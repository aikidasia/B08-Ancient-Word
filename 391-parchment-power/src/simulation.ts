import { AMENDMENTS, CRISES, MODULE_BY_ID, SLOTS } from './data';
import { AmendmentId, CrisisDef, Gauges, ModuleId, ScreenMode, SimSnapshot, SlotId } from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class ConstitutionSim {
  public screen: ScreenMode = 'title';
  public slots: Record<SlotId, ModuleId | null>;
  public gauges: Gauges = { executive: 74, legislature: 24, judiciary: 22, liberty: 38 };
  public targetGauges: Gauges = { executive: 74, legislature: 24, judiciary: 22, liberty: 38 };
  /** Cumulative shock/amendment offsets from crises */
  public crisisOffset: Gauges = { executive: 0, legislature: 0, judiciary: 0, liberty: 0 };

  public crisisIndex = 0;
  public crisisActive = false;
  public needsAmendment = false;
  public quillsRemaining = 2;
  public score = 0;
  public outcome: 'none' | 'ratified' | 'tyranny' | 'collapse' = 'none';
  public outcomeReason = '';
  public crisisLog: SimSnapshot['crisisLog'] = [];
  public uncheckedTyranny = true;
  public activeCrisisId: string | null = null;

  constructor() {
    this.slots = this.createInitialSlots();
    this.recomputeTargets();
    this.gauges = { ...this.targetGauges };
  }

  private createInitialSlots(): Record<SlotId, ModuleId | null> {
    return {
      exec: 'veto', // Starts unchecked to visibly demonstrate tyranny risk!
      leg: null,
      jud: null,
      core: null,
      civic_left: null,
      contract: null,
      civic_right: null
    };
  }

  public reset(startPlaying: boolean): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.slots = this.createInitialSlots();
    this.crisisOffset = { executive: 0, legislature: 0, judiciary: 0, liberty: 0 };
    this.crisisIndex = 0;
    this.crisisActive = false;
    this.needsAmendment = false;
    this.quillsRemaining = 2;
    this.score = 0;
    this.outcome = 'none';
    this.outcomeReason = '';
    this.crisisLog = [];
    this.activeCrisisId = null;
    this.recomputeTargets();
    this.gauges = { ...this.targetGauges };
  }

  public getPlacedModules(): Set<ModuleId> {
    const set = new Set<ModuleId>();
    for (const slot of SLOTS) {
      const m = this.slots[slot.id];
      if (m) set.add(m);
    }
    return set;
  }

  public findSlotOf(moduleId: ModuleId): SlotId | null {
    for (const slot of SLOTS) {
      if (this.slots[slot.id] === moduleId) return slot.id;
    }
    return null;
  }

  public placeModule(slotId: SlotId, moduleId: ModuleId | null): { changed: boolean; harmonized: boolean } {
    if (this.screen !== 'playing') return { changed: false, harmonized: false };
    const prev = this.slots[slotId];
    if (prev === moduleId) return { changed: false, harmonized: false };

    if (moduleId) {
      // Remove from any previous slot so each module exists once on the blueprint
      const oldSlot = this.findSlotOf(moduleId);
      if (oldSlot) {
        this.slots[oldSlot] = null;
      }
    }
    this.slots[slotId] = moduleId;
    this.recomputeTargets();

    const harmonized = moduleId
      ? MODULE_BY_ID[moduleId].preferredSlots.includes(slotId)
      : false;
    return { changed: true, harmonized };
  }

  public recomputeTargets(): void {
    const placed = this.getPlacedModules();

    let exec = 46;
    let leg = 26;
    let jud = 24;
    let lib = 40;

    const hasRights = placed.has('rights');
    const hasSep = placed.has('separation');
    const hasCourts = placed.has('courts');
    const hasLeg = placed.has('legislature');
    const hasVeto = placed.has('veto');
    const hasPress = placed.has('press');
    const hasWill = placed.has('general_will');

    if (hasRights) {
      lib += 20;
      exec -= 7;
      jud += 6;
    }
    if (hasCourts) {
      jud += 26;
      exec -= 15;
      lib += 8;
    }
    if (hasLeg) {
      leg += 28;
      exec -= 12;
      lib += 10;
    }
    if (hasPress) {
      lib += 16;
      exec -= 9;
      leg += 6;
    }
    if (hasWill) {
      leg += 14;
      lib += 14;
      if (hasRights) lib += 8; // Locke + Rousseau civic consent synergy
    }

    // Executive Veto: constructive when checked, tyrannical when unchecked!
    let unchecked = false;
    if (hasVeto) {
      exec += 26;
      leg -= 6;
      if (hasCourts && hasLeg) {
        // Properly checked Executive Veto
        exec -= 12;
        lib += 8;
      } else {
        // Unchecked Executive surges toward Absolute Power!
        exec += 14;
        lib -= 12;
        unchecked = true;
      }
    } else if (!hasSep && !hasCourts && !hasLeg) {
      // Vacuum of institutional checks
      exec += 18;
      lib -= 10;
      unchecked = true;
    }

    // Montesquieu's Three-Branch Separation pulls all 3 branches toward equilibrium
    if (hasSep) {
      const pull = (val: number) => val + (48 - val) * 0.42;
      exec = pull(exec);
      leg = pull(leg);
      jud = pull(jud);
      lib += 10;
      unchecked = false;
    }

    // Harmonious slot placement bonus (subtle +2 Liberty per resonant slot)
    let harmonyBonus = 0;
    for (const slot of SLOTS) {
      const m = this.slots[slot.id];
      if (m && MODULE_BY_ID[m].preferredSlots.includes(slot.id)) {
        harmonyBonus += 1.5;
      }
    }
    lib += Math.round(harmonyBonus);

    // Apply cumulative crisis/amendment offsets
    exec += this.crisisOffset.executive;
    leg += this.crisisOffset.legislature;
    jud += this.crisisOffset.judiciary;
    lib += this.crisisOffset.liberty;

    // If Separation of Powers is active, cap extreme branch spikes slightly
    if (hasSep) {
      exec = Math.min(exec, 84);
      leg = Math.min(leg, 84);
      jud = Math.min(jud, 84);
    }

    this.uncheckedTyranny = unchecked || exec >= 78;
    this.targetGauges = {
      executive: Math.round(clamp(exec, 0, 100)),
      legislature: Math.round(clamp(leg, 0, 100)),
      judiciary: Math.round(clamp(jud, 0, 100)),
      liberty: Math.round(clamp(lib, 0, 100))
    };
  }

  public step(dtSeconds: number): void {
    const rate = Math.min(1, dtSeconds * 6.5);
    this.gauges.executive += (this.targetGauges.executive - this.gauges.executive) * rate;
    this.gauges.legislature += (this.targetGauges.legislature - this.gauges.legislature) * rate;
    this.gauges.judiciary += (this.targetGauges.judiciary - this.gauges.judiciary) * rate;
    this.gauges.liberty += (this.targetGauges.liberty - this.gauges.liberty) * rate;

    if (Math.abs(this.gauges.executive - this.targetGauges.executive) < 0.25) {
      this.gauges.executive = this.targetGauges.executive;
    }
    if (Math.abs(this.gauges.legislature - this.targetGauges.legislature) < 0.25) {
      this.gauges.legislature = this.targetGauges.legislature;
    }
    if (Math.abs(this.gauges.judiciary - this.targetGauges.judiciary) < 0.25) {
      this.gauges.judiciary = this.targetGauges.judiciary;
    }
    if (Math.abs(this.gauges.liberty - this.targetGauges.liberty) < 0.25) {
      this.gauges.liberty = this.targetGauges.liberty;
    }
  }

  public getCurrentCrisis(): CrisisDef | null {
    if (this.crisisIndex >= CRISES.length) return null;
    return CRISES[this.crisisIndex];
  }

  public runNextCrisis(): {
    crisis: CrisisDef;
    held: boolean;
    partial: boolean;
    missingNames: string[];
    needsAmendment: boolean;
    ended: boolean;
  } | null {
    if (this.screen !== 'playing' || this.crisisIndex >= CRISES.length) return null;

    const crisis = CRISES[this.crisisIndex];
    const placed = this.getPlacedModules();
    const missing = crisis.requiredModules.filter((id) => !placed.has(id));
    const held = missing.length === 0;
    const partial = missing.length === 1;

    this.activeCrisisId = crisis.id;
    this.crisisActive = true;

    const scale = held ? 1 : partial ? 0.65 : 1.0;
    const d = held ? crisis.passDelta : crisis.failDelta;
    this.crisisOffset.executive += Math.round(d.executive * scale);
    this.crisisOffset.legislature += Math.round(d.legislature * scale);
    this.crisisOffset.judiciary += Math.round(d.judiciary * scale);
    this.crisisOffset.liberty += Math.round(d.liberty * scale);

    this.recomputeTargets();

    const principlesTested = crisis.requiredModules
      .map((id) => MODULE_BY_ID[id].shortName)
      .join(' & ');

    this.crisisLog.push({
      crisisId: crisis.id,
      title: crisis.title.replace(/^Crisis [IV]+:\s*/, ''),
      held,
      principlesTested
    });

    if (held) {
      this.score += 250;
    } else if (partial) {
      this.score += 100;
    }

    this.crisisIndex += 1;

    const danger =
      this.targetGauges.executive >= 78 ||
      this.targetGauges.legislature >= 84 ||
      this.targetGauges.judiciary >= 84 ||
      this.targetGauges.liberty <= 28;

    let ended = false;
    if (!held && danger && this.quillsRemaining > 0) {
      this.needsAmendment = true;
    } else {
      this.needsAmendment = false;
      ended = this.checkTerminalState();
    }

    return {
      crisis,
      held,
      partial,
      missingNames: missing.map((id) => MODULE_BY_ID[id].name),
      needsAmendment: this.needsAmendment,
      ended
    };
  }

  public applyAmendment(id: AmendmentId): { applied: boolean; ended: boolean } {
    if (this.screen !== 'playing' || this.quillsRemaining <= 0) {
      return { applied: false, ended: false };
    }
    const def = AMENDMENTS.find((a) => a.id === id);
    if (!def) return { applied: false, ended: false };

    this.quillsRemaining -= 1;
    this.crisisOffset.executive += def.delta.executive;
    this.crisisOffset.legislature += def.delta.legislature;
    this.crisisOffset.judiciary += def.delta.judiciary;
    this.crisisOffset.liberty += def.delta.liberty;
    this.needsAmendment = false;
    this.score += 75;
    this.recomputeTargets();
    const ended = this.checkTerminalState();
    return { applied: true, ended };
  }

  public dismissAmendmentAndEvaluate(): boolean {
    this.needsAmendment = false;
    return this.checkTerminalState();
  }

  public checkTerminalState(): boolean {
    const g = this.targetGauges;
    if (g.executive >= 90) {
      this.screen = 'gameover';
      this.outcome = 'tyranny';
      this.outcomeReason =
        'Unchecked Executive authority overwhelmed the blueprint and seized Absolute Power.';
      return true;
    }
    if (g.legislature >= 92 || g.judiciary >= 92) {
      this.screen = 'gameover';
      this.outcome = 'tyranny';
      this.outcomeReason =
        'A single branch monopolized the state without counterbalancing checks.';
      return true;
    }
    if (g.liberty <= 12) {
      this.screen = 'gameover';
      this.outcome = 'collapse';
      this.outcomeReason =
        'Public Liberty and civic consent collapsed under unmitigated crisis shocks.';
      return true;
    }

    if (this.crisisIndex >= CRISES.length) {
      // Survived all 4 crises!
      const balanceBonus =
        Math.round(g.liberty * 3) +
        Math.max(0, 150 - Math.abs(g.executive - 50) * 3) +
        this.quillsRemaining * 75;
      this.score += balanceBonus;
      this.screen = 'gameover';
      this.outcome = 'ratified';
      this.outcomeReason =
        'Your Enlightenment blueprint withstood every constitutional crisis with balanced powers!';
      return true;
    }
    return false;
  }

  public getSnapshot(): SimSnapshot {
    return {
      screen: this.screen,
      slots: { ...this.slots },
      gauges: {
        executive: Math.round(this.gauges.executive),
        legislature: Math.round(this.gauges.legislature),
        judiciary: Math.round(this.gauges.judiciary),
        liberty: Math.round(this.gauges.liberty)
      },
      targetGauges: { ...this.targetGauges },
      crisisIndex: this.crisisIndex,
      crisisActive: this.crisisActive,
      needsAmendment: this.needsAmendment,
      quillsRemaining: this.quillsRemaining,
      score: this.score,
      outcome: this.outcome,
      outcomeReason: this.outcomeReason,
      crisisLog: [...this.crisisLog],
      uncheckedTyranny: this.uncheckedTyranny,
      activeCrisisId: this.activeCrisisId
    };
  }
}
