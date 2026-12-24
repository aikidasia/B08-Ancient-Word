import EventEmitter from 'eventemitter3';
import { SCENARIOS } from './scenarios';
import {
  BuildMode,
  CorridorEdge,
  GameReport,
  LayerState,
  MapNode,
  NetworkKind,
  QuotaLevel,
  ScenarioData,
  ScenarioId,
  SimEventLog,
  SimulationState
} from './types';

function cloneScenario(id: ScenarioId): ScenarioData {
  return JSON.parse(JSON.stringify(SCENARIOS[id])) as ScenarioData;
}

export class SimulationEngine extends EventEmitter {
  public state: SimulationState;
  public scenario: ScenarioData;

  constructor(initialScenario: ScenarioId = 'congo') {
    super();
    this.scenario = cloneScenario(initialScenario);
    this.state = this.createInitialState(this.scenario, 'title');
  }

  private createInitialState(sc: ScenarioData, screen: 'title' | 'playing'): SimulationState {
    const state: SimulationState = {
      screen,
      scenarioId: sc.id,
      year: sc.startYear,
      epoch: 1,
      maxEpochs: sc.maxEpochs,
      treasury: sc.initialTreasury,
      diplomacy: sc.initialDiplomacy,
      sovereignty: sc.initialSovereignty,
      unrest: sc.initialUnrest,
      score: 0,
      demandMet: { rubber: 0, copper: 0, palm_oil: 0 },
      layers: {
        indigenous: true,
        colonial: true,
        flows: true,
        terrain: true
      },
      buildMode: 'inspect',
      selectedNodeId: sc.nodes[0]?.id ?? null,
      pendingFromNodeId: null,
      nodes: sc.nodes,
      edges: sc.edges,
      colonialBorders: sc.colonialBorders,
      rivals: sc.rivals,
      latestEvent: {
        year: sc.startYear,
        tag: 'Dispatch',
        message: sc.historicalContext
      },
      report: null
    };
    this.recomputeDemand(state, sc);
    this.recomputeScore(state);
    return state;
  }

  public loadScenario(id: ScenarioId, startPlaying = false): void {
    this.scenario = cloneScenario(id);
    this.state = this.createInitialState(this.scenario, startPlaying ? 'playing' : 'title');
    this.emit('scenarioChanged', this.scenario, this.state);
    this.emit('stateChanged', this.state);
  }

  public startGame(): void {
    if (this.state.screen === 'playing') return;
    this.state.screen = 'playing';
    this.emit('sfx', 'stamp');
    this.emit('stateChanged', this.state);
  }

  public returnToTitle(): void {
    this.loadScenario(this.state.scenarioId, false);
  }

  public toggleLayer(layer: keyof LayerState): void {
    this.state.layers[layer] = !this.state.layers[layer];
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public setBuildMode(mode: BuildMode): void {
    this.state.buildMode = mode;
    this.state.pendingFromNodeId = mode === 'inspect' ? null : this.state.selectedNodeId;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public selectNode(nodeId: string | null): void {
    if (!nodeId) {
      this.state.selectedNodeId = null;
      this.state.pendingFromNodeId = null;
      this.emit('stateChanged', this.state);
      return;
    }

    if (this.state.buildMode !== 'inspect' && this.state.pendingFromNodeId && this.state.pendingFromNodeId !== nodeId) {
      const edge = this.findEdgeBetween(this.state.pendingFromNodeId, nodeId);
      if (edge) {
        const built = this.buildCorridor(edge.id, this.state.buildMode);
        if (built) {
          this.state.selectedNodeId = nodeId;
          this.state.pendingFromNodeId = nodeId;
          this.emit('stateChanged', this.state);
          return;
        }
      }
    }

    this.state.selectedNodeId = nodeId;
    if (this.state.buildMode !== 'inspect') {
      this.state.pendingFromNodeId = nodeId;
    }
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public findEdgeBetween(a: string, b: string): CorridorEdge | undefined {
    return this.state.edges.find(
      (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a)
    );
  }

  public getNode(id: string): MapNode | undefined {
    return this.state.nodes.find((n) => n.id === id);
  }

  public getConnectedEdges(nodeId: string): CorridorEdge[] {
    return this.state.edges.filter((e) => e.from === nodeId || e.to === nodeId);
  }

  public buildCorridor(edgeId: string, kind: 'extractive' | 'local'): boolean {
    if (this.state.screen !== 'playing') return false;
    const edge = this.state.edges.find((e) => e.id === edgeId);
    if (!edge || edge.network === kind) return false;

    const cost = kind === 'extractive' ? edge.costExtractive : edge.costLocal;
    if (this.state.treasury < cost) {
      this.pushEvent('Dispatch', `Insufficient funds (£${cost} required) to construct corridor.`);
      this.emit('sfx', 'unrest');
      this.emit('stateChanged', this.state);
      return false;
    }

    this.state.treasury -= cost;
    edge.network = kind;

    if (kind === 'extractive') {
      this.state.unrest = this.clamp(this.state.unrest + 6, 0, 100);
      this.state.sovereignty = this.clamp(this.state.sovereignty - 3, 0, 100);
      this.pushEvent('Dispatch', `Extractive rail corridor laid (£${cost}). Export capacity rises, but local unrest climbs.`);
      this.emit('sfx', 'rail');
    } else {
      this.state.sovereignty = this.clamp(this.state.sovereignty + 5, 0, 100);
      this.state.unrest = this.clamp(this.state.unrest - 4, 0, 100);
      this.pushEvent('Dispatch', `Integrated local network completed (£${cost}). Regional resilience & sovereignty strengthened.`);
      this.emit('sfx', 'local');
    }

    this.recomputeDemand(this.state, this.scenario);
    this.recomputeScore(this.state);
    this.emit('stateChanged', this.state);
    return true;
  }

  public setNodeQuota(nodeId: string, quota: QuotaLevel): void {
    if (this.state.screen !== 'playing') return;
    const node = this.getNode(nodeId);
    if (!node || node.resource === 'none') return;
    node.quota = quota;
    if (quota === 'forced') {
      this.state.unrest = this.clamp(this.state.unrest + 5, 0, 100);
      this.pushEvent('Unrest', `Forced extraction quota imposed at ${node.name}. Output surges while unrest escalates.`);
      this.emit('sfx', 'unrest');
    } else if (quota === 'low') {
      this.state.unrest = this.clamp(this.state.unrest - 3, 0, 100);
      this.pushEvent('Dispatch', `Sustainable low quota adopted at ${node.name}, preserving reserves.`);
      this.emit('sfx', 'click');
    } else {
      this.pushEvent('Dispatch', `Standard extraction quota set at ${node.name}.`);
      this.emit('sfx', 'click');
    }
    this.recomputeDemand(this.state, this.scenario);
    this.recomputeScore(this.state);
    this.emit('stateChanged', this.state);
  }

  public resolveStrike(nodeId: string, method: 'reform' | 'suppress'): void {
    if (this.state.screen !== 'playing') return;
    const node = this.getNode(nodeId);
    if (!node || !node.unrestStrike) return;

    if (method === 'reform') {
      const cost = 22;
      if (this.state.treasury < cost) {
        this.pushEvent('Unrest', `Need £${cost} to grant labor reforms at ${node.name}.`);
        this.emit('sfx', 'unrest');
        this.emit('stateChanged', this.state);
        return;
      }
      this.state.treasury -= cost;
      node.unrestStrike = false;
      if (node.quota === 'forced') node.quota = 'standard';
      this.state.unrest = this.clamp(this.state.unrest - 12, 0, 100);
      this.state.sovereignty = this.clamp(this.state.sovereignty + 4, 0, 100);
      this.pushEvent('Dispatch', `Labor reforms & fair wages end the strike at ${node.name}.`);
      this.emit('sfx', 'local');
    } else {
      const cost = 15;
      if (this.state.treasury < cost) return;
      this.state.treasury -= cost;
      node.unrestStrike = false;
      this.state.unrest = this.clamp(this.state.unrest + 8, 0, 100);
      this.state.sovereignty = this.clamp(this.state.sovereignty - 6, 0, 100);
      this.pushEvent('Unrest', `Coercive suppression reopens ${node.name}, but deepens resentment across the basin.`);
      this.emit('sfx', 'unrest');
    }

    this.recomputeDemand(this.state, this.scenario);
    this.recomputeScore(this.state);
    this.emit('stateChanged', this.state);
  }

  public fortifyNode(nodeId: string): void {
    if (this.state.screen !== 'playing') return;
    const node = this.getNode(nodeId);
    if (!node || node.fortified) return;
    const cost = node.terrain === 'highlands' ? 28 : 36;
    if (this.state.treasury < cost) {
      this.pushEvent('Defense', `Need £${cost} to fortify ${node.name} with modernized arms.`);
      this.emit('sfx', 'unrest');
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    node.fortified = true;
    node.defenseBonus += node.terrain === 'highlands' ? 25 : 15;
    this.state.sovereignty = this.clamp(this.state.sovereignty + 6, 0, 100);
    this.pushEvent(
      'Defense',
      `${node.name} fortified with modernized artillery (${node.terrain === 'highlands' ? 'Highland advantage!' : 'Garrison ready'}).`
    );
    this.emit('sfx', 'stamp');
    this.recomputeScore(this.state);
    this.emit('stateChanged', this.state);
  }

  public modernizeCapital(nodeId: string): void {
    if (this.state.screen !== 'playing') return;
    const node = this.getNode(nodeId);
    if (!node || node.modernized || node.kind !== 'city') return;
    const cost = 35;
    if (this.state.treasury < cost) {
      this.pushEvent('Dispatch', `Need £${cost} to fund administrative modernization at ${node.name}.`);
      this.emit('sfx', 'unrest');
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    node.modernized = true;
    this.state.diplomacy += 2;
    this.state.sovereignty = this.clamp(this.state.sovereignty + 8, 0, 100);
    this.state.unrest = this.clamp(this.state.unrest - 5, 0, 100);
    this.pushEvent('Treaty', `Diplomatic & administrative modernization completed in ${node.name} (+2 Seals, +8% Sovereignty).`);
    this.emit('sfx', 'local');
    this.recomputeScore(this.state);
    this.emit('stateChanged', this.state);
  }

  public exploitRivalry(rivalId: string): void {
    if (this.state.screen !== 'playing') return;
    const rival = this.state.rivals.find((r) => r.id === rivalId);
    if (!rival) return;
    if (this.state.diplomacy < 1) {
      this.pushEvent('Treaty', 'Need at least 1 Diplomatic Seal (⚷) to exploit inter-imperial rivalry.');
      this.emit('sfx', 'unrest');
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.diplomacy -= 1;
    rival.pressure = this.clamp(rival.pressure - 22, 5, 100);
    this.state.sovereignty = this.clamp(this.state.sovereignty + 5, 0, 100);
    this.pushEvent('Treaty', `Envoys play ${rival.rivalryWith} against ${rival.name}, easing imperial pressure by 22%.`);
    this.emit('sfx', 'stamp');
    this.recomputeScore(this.state);
    this.emit('stateChanged', this.state);
  }

  public signBufferTreaty(rivalId: string): void {
    if (this.state.screen !== 'playing') return;
    const rival = this.state.rivals.find((r) => r.id === rivalId);
    if (!rival || rival.treatySigned) return;
    if (this.state.diplomacy < 2 || this.state.treasury < 20) {
      this.pushEvent('Treaty', 'Buffer-state treaty requires 2 Diplomatic Seals (⚷) and £20.');
      this.emit('sfx', 'unrest');
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.diplomacy -= 2;
    this.state.treasury -= 20;
    rival.treatySigned = true;
    rival.pressure = this.clamp(rival.pressure - 30, 0, 100);
    this.state.sovereignty = this.clamp(this.state.sovereignty + 10, 0, 100);

    // Lock first unlocked colonial border
    const border = this.state.colonialBorders.find((b) => !b.treatyLocked);
    if (border) {
      border.treatyLocked = true;
      border.contested = false;
    }

    this.pushEvent('Treaty', `Buffer-state border treaty ratified with ${rival.name}! Contested frontier stabilized.`);
    this.emit('sfx', 'stamp');
    this.recomputeScore(this.state);
    this.emit('stateChanged', this.state);
  }

  public advanceEpoch(): void {
    if (this.state.screen !== 'playing') return;

    this.state.epoch += 1;
    this.state.year += 2;

    // 1. Calculate connected export flows, treasury revenue, depletion, and unrest
    const portConnected = this.computePortConnectedNodes();
    let epochRevenue = 18; // base regional customs
    let unrestDelta = 0;
    let sovereigntyDelta = 0;
    let newlyDepleted: string | null = null;
    let newStrikeNode: string | null = null;

    const extractiveCount = this.state.edges.filter((e) => e.network === 'extractive').length;
    const localCount = this.state.edges.filter((e) => e.network === 'local').length;

    for (const node of this.state.nodes) {
      if (node.resource !== 'none') {
        const isExporting = portConnected.has(node.id) && !node.unrestStrike && node.reserves > 0;
        const quotaMult = node.quota === 'forced' ? 1.55 : node.quota === 'low' ? 0.6 : 1.0;

        if (isExporting) {
          const out = Math.round(node.baseOutput * quotaMult * (node.reserves > 15 ? 1 : 0.45));
          epochRevenue += Math.round(out * 0.95);

          // Resource depletion
          const drain = node.quota === 'forced' ? 22 : node.quota === 'low' ? 7 : 13;
          const prevRes = node.reserves;
          node.reserves = this.clamp(node.reserves - drain, 0, 100);
          if (prevRes > 0 && node.reserves === 0) {
            newlyDepleted = node.name;
          }

          if (node.quota === 'forced') {
            unrestDelta += 8;
            if (!node.unrestStrike && (this.state.unrest + unrestDelta >= 42 || this.state.epoch % 2 === 0)) {
              node.unrestStrike = true;
              newStrikeNode = node.name;
            }
          } else if (node.quota === 'standard') {
            unrestDelta += 2;
          }
        }
      }
      if (node.modernized) {
        sovereigntyDelta += 2;
        epochRevenue += 6;
      }
    }

    // Extractive vs local network structural effect
    unrestDelta += extractiveCount * 2 - localCount * 2;
    sovereigntyDelta += localCount * 2 - extractiveCount * 2;

    // 2. Imperial rivalry pressure & military incursion check
    let maxPressure = 0;
    let aggressiveRival = this.state.rivals[0];
    for (const r of this.state.rivals) {
      if (!r.treatySigned) {
        r.pressure = this.clamp(r.pressure + 6, 0, 100);
      } else {
        r.pressure = this.clamp(r.pressure - 2, 0, 100);
      }
      if (r.pressure > maxPressure) {
        maxPressure = r.pressure;
        aggressiveRival = r;
      }
    }

    const totalDefense = this.state.nodes.reduce(
      (sum, n) => sum + (n.fortified ? n.defenseBonus : Math.round(n.defenseBonus * 0.25)),
      0
    );

    let eventHandled = false;
    if (maxPressure >= 68 && aggressiveRival && !aggressiveRival.treatySigned) {
      if (totalDefense >= 85) {
        // Highland / military victory (like Adwa!)
        aggressiveRival.pressure = this.clamp(aggressiveRival.pressure - 28, 10, 100);
        sovereigntyDelta += 8;
        this.state.diplomacy += 1;
        this.pushEvent(
          'Defense',
          `${this.state.year}: Fortified highlands repel ${aggressiveRival.name}'s advance! (+8% Sovereignty, +1 Seal)`
        );
        this.emit('sfx', 'stamp');
        eventHandled = true;
      } else {
        sovereigntyDelta -= 11;
        unrestDelta += 5;
        this.pushEvent(
          'Unrest',
          `${this.state.year}: ${aggressiveRival.name} pushes an artificial border incursion! Fortify highlands or sign a treaty.`
        );
        this.emit('sfx', 'unrest');
        eventHandled = true;
      }
    }

    // Apply deltas
    this.state.treasury += epochRevenue;
    if (this.state.epoch % 2 === 1) {
      this.state.diplomacy += 1;
    }
    this.state.unrest = this.clamp(this.state.unrest + unrestDelta, 0, 100);
    this.state.sovereignty = this.clamp(this.state.sovereignty + sovereigntyDelta, 0, 100);

    // Secondary event notifications
    if (!eventHandled) {
      if (newStrikeNode) {
        this.pushEvent(
          'Unrest',
          `${this.state.year}: Labor uprising & rail strike erupts at ${newStrikeNode}! Exports halted until resolved.`
        );
        this.emit('sfx', 'unrest');
      } else if (newlyDepleted) {
        this.pushEvent(
          'Depletion',
          `${this.state.year}: Reserves at ${newlyDepleted} are exhausted! Reroute rail corridors to interior deposits.`
        );
        this.emit('sfx', 'unrest');
      } else {
        this.pushEvent(
          'Dispatch',
          `${this.state.year}: Epoch closed. Customs & rail revenue +£${epochRevenue}.`
        );
        this.emit('sfx', 'turn');
      }
    }

    this.recomputeDemand(this.state, this.scenario);
    this.recomputeScore(this.state);

    // 3. Check end conditions
    if (this.state.sovereignty <= 0 || this.state.unrest >= 100 || this.state.epoch >= this.state.maxEpochs) {
      this.finishSimulation();
    }

    this.emit('stateChanged', this.state);
  }

  public computePortConnectedNodes(): Set<string> {
    const visited = new Set<string>();
    const queue: string[] = [];
    for (const n of this.state.nodes) {
      if (n.kind === 'port') {
        visited.add(n.id);
        queue.push(n.id);
      }
    }
    while (queue.length > 0) {
      const cur = queue.shift()!;
      for (const e of this.state.edges) {
        if (e.network === 'none') continue;
        const next = e.from === cur ? e.to : e.to === cur ? e.from : null;
        if (next && !visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    return visited;
  }

  private recomputeDemand(state: SimulationState, sc: ScenarioData): void {
    const portConnected = new Set<string>();
    const queue: string[] = [];
    for (const n of state.nodes) {
      if (n.kind === 'port') {
        portConnected.add(n.id);
        queue.push(n.id);
      }
    }
    while (queue.length > 0) {
      const cur = queue.shift()!;
      for (const e of state.edges) {
        if (e.network === 'none') continue;
        const next = e.from === cur ? e.to : e.to === cur ? e.from : null;
        if (next && !portConnected.has(next)) {
          portConnected.add(next);
          queue.push(next);
        }
      }
    }

    const totals = { rubber: 0, copper: 0, palm_oil: 0 };
    for (const n of state.nodes) {
      if (n.resource === 'none' || n.reserves <= 0 || n.unrestStrike) continue;
      if (!portConnected.has(n.id)) continue;
      const quotaMult = n.quota === 'forced' ? 1.55 : n.quota === 'low' ? 0.6 : 1.0;
      totals[n.resource] += Math.round(n.baseOutput * quotaMult);
    }

    state.demandMet = {
      rubber: Math.min(100, Math.round((totals.rubber / Math.max(1, sc.demandTargets.rubber)) * 100)),
      copper: Math.min(100, Math.round((totals.copper / Math.max(1, sc.demandTargets.copper)) * 100)),
      palm_oil: Math.min(100, Math.round((totals.palm_oil / Math.max(1, sc.demandTargets.palm_oil)) * 100))
    };
  }

  private recomputeScore(state: SimulationState): void {
    const avgDem = Math.round((state.demandMet.rubber + state.demandMet.copper + state.demandMet.palm_oil) / 3);
    const localCount = state.edges.filter((e) => e.network === 'local').length;
    const treaties = state.rivals.filter((r) => r.treatySigned).length;
    state.score = Math.max(
      0,
      Math.round(state.sovereignty * 10 + avgDem * 4 + localCount * 45 + treaties * 80 - state.unrest * 4)
    );
  }

  private finishSimulation(): void {
    this.state.screen = 'gameover';
    const extractiveCount = this.state.edges.filter((e) => e.network === 'extractive').length;
    const localCount = this.state.edges.filter((e) => e.network === 'local').length;
    const avgDemandMet = Math.round(
      (this.state.demandMet.rubber + this.state.demandMet.copper + this.state.demandMet.palm_oil) / 3
    );
    const depletedNodes = this.state.nodes.filter((n) => n.resource !== 'none' && n.reserves <= 0).length;

    let grade = 'Contested Frontier';
    let summary = '';
    let victory = true;

    if (this.state.sovereignty <= 0) {
      grade = 'Partitioned Colony';
      summary = `By ${this.state.year}, artificial imperial borders absorbed the region's autonomous polities as unchecked extraction eroded local authority.`;
      victory = false;
    } else if (this.state.unrest >= 100) {
      grade = 'Basin-Wide Uprising';
      summary = `In ${this.state.year}, coercive extraction quotas ignited a general labor uprising, severing export corridors across ${this.scenario.name}.`;
      victory = false;
    } else if (this.state.sovereignty >= 70 && localCount >= extractiveCount) {
      grade = 'Sovereign Modernization';
      summary = `Through 1909, your integrated local networks, highland defenses, and deft treaty diplomacy preserved regional sovereignty—mirroring Ethiopia's victory at Adwa and Siam's buffer-statecraft.`;
      victory = true;
    } else if (avgDemandMet >= 60 && this.state.sovereignty >= 45) {
      grade = 'Negotiated Buffer Economy';
      summary = `You balanced European industrial resource demand with targeted local infrastructure and diplomacy, avoiding total partition while weathering imperial pressure.`;
      victory = true;
    } else {
      grade = 'Extractive Enclave';
      summary = `Rail corridors funneled raw materials directly to export ports while leaving interior polities fragmented across artificial colonial lines.`;
      victory = this.state.sovereignty >= 35;
    }

    const takeaway =
      extractiveCount > localCount
        ? `Historical Geography Note: Your map leaned toward extractive spoke-railways (${extractiveCount} extractive vs. ${localCount} local), which historically maximized European port exports while leaving inland regions disconnected and vulnerable to labor unrest.`
        : `Historical Geography Note: Your map prioritized integrated regional networks (${localCount} local vs. ${extractiveCount} extractive), which historically strengthened internal cohesion, administrative modernization, and diplomatic leverage.`;

    this.state.report = {
      title: `Historical Geographer's Report (${this.state.year})`,
      grade,
      summary,
      takeaway,
      sovereignty: this.state.sovereignty,
      unrest: this.state.unrest,
      extractiveCount,
      localCount,
      avgDemandMet,
      depletedNodes,
      victory
    };
    this.emit('sfx', victory ? 'victory' : 'unrest');
  }

  private pushEvent(tag: SimEventLog['tag'], message: string): void {
    this.state.latestEvent = {
      year: this.state.year,
      tag,
      message
    };
  }

  private clamp(v: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
}
