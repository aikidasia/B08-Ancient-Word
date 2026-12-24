import { PORTS, SUPPLY_PRICES, UPGRADES } from '../data';
import type { FleetController } from '../state';
import type { FleetState, PortId, UpgradeId } from '../types';

export class ScrollUI {
  private root: HTMLElement;
  private controller: FleetController;
  private onUserGesture: () => void;
  private onToggleMute: () => void;
  private needleEl: HTMLElement | null = null;
  private lastRenderSignature = '';

  constructor(
    root: HTMLElement,
    controller: FleetController,
    opts: { onUserGesture: () => void; onToggleMute: () => void }
  ) {
    this.root = root;
    this.controller = controller;
    this.onUserGesture = opts.onUserGesture;
    this.onToggleMute = opts.onToggleMute;

    this.controller.on('change', (state) => this.render(state));
    this.render(this.controller.state);
  }

  public syncNeedle(): void {
    const enc = this.controller.state.encounter;
    if (this.needleEl && enc && enc.kind === 'squall' && !enc.resolved) {
      this.needleEl.style.left = `${(enc.needlePos * 100).toFixed(1)}%`;
    }
  }

  private render(state: FleetState): void {
    // Avoid needless DOM churn if non-visual fields only changed
    const sig = JSON.stringify({
      phase: state.phase,
      voyage: state.voyage,
      silver: state.silver,
      favor: state.favor,
      prestige: state.maritimePrestige,
      frontier: state.frontierDefense,
      porcelain: state.porcelain,
      silk: state.silk,
      water: state.water,
      hull: state.hull,
      upgrades: state.upgrades,
      monsoon: state.monsoon,
      port: state.currentPort,
      trades: state.completedTradesThisVoyage,
      cargo: state.cargoTributes,
      encResolved: state.encounter?.resolved,
      encKind: state.encounter?.kind,
      toast: state.toast,
      muted: state.muted,
    });
    if (sig === this.lastRenderSignature) return;
    this.lastRenderSignature = sig;

    this.needleEl = null;

    const hudHtml = state.phase === 'title' ? '' : this.renderHudBar(state);
    const toastHtml = state.toast ? `<div class="toast-banner">${escapeHtml(state.toast)}</div>` : '';
    let bodyHtml = '';

    switch (state.phase) {
      case 'title':
        bodyHtml = this.renderTitle(state);
        break;
      case 'court_debate':
        bodyHtml = this.renderCourtDebate(state);
        break;
      case 'outfitting':
        bodyHtml = this.renderOutfitting(state);
        break;
      case 'chart':
        bodyHtml = this.renderChartDock(state);
        break;
      case 'sailing':
        bodyHtml = this.renderSailingBanner(state);
        break;
      case 'encounter':
        bodyHtml = this.renderEncounter(state);
        break;
      case 'port':
        bodyHtml = this.renderPortDioramaPanel(state);
        break;
      case 'voyage_summary':
        bodyHtml = this.renderVoyageSummary(state);
        break;
      case 'victory':
        bodyHtml = this.renderVictory(state);
        break;
      case 'gameover':
        bodyHtml = this.renderGameOver(state);
        break;
    }

    this.root.innerHTML = `${hudHtml}${toastHtml}${bodyHtml}`;
    this.bindEvents(state);
  }

  private renderHudBar(state: FleetState): string {
    const monsoonLabel =
      state.monsoon === 'NE' ? 'NE Monsoon ↙ (West)' : 'SW Monsoon ↗ (East)';
    const monsoonClass = state.monsoon === 'NE' ? 'monsoon-ne' : 'monsoon-sw';

    return `
      <header class="hud-bar" role="status">
        <div class="hud-group">
          <span class="hud-voyage-badge">Voyage ${state.voyage}/${state.maxVoyages} · ${state.year}</span>
          <span class="hud-pill ${monsoonClass}" title="Northeast Monsoon aids sailing West to Africa; Southwest Monsoon aids returning East to Nanjing.">${monsoonLabel}</span>
          <span class="hud-pill" title="Treasury Silver for supplies & upgrades">Silver <strong>${state.silver}</strong></span>
          <span class="hud-pill" title="Diplomatic Gifts: Porcelain & Fine Silk">Porcelain <strong>${state.porcelain}</strong> · Silk <strong>${state.silk}</strong></span>
          <span class="hud-pill ${state.water <= 20 ? 'warn' : ''}" title="Fresh-Water Ships supply">Water <strong>${state.water}/${state.maxWater}</strong></span>
        </div>
        <div class="hud-group">
          <div class="hud-gauges">
            ${this.renderGauge('Favor', state.favor, 'fill-favor')}
            ${this.renderGauge('Prestige', state.maritimePrestige, 'fill-prestige')}
            ${this.renderGauge('Frontier', state.frontierDefense, 'fill-frontier')}
            ${this.renderGauge('Hull', state.hull, 'fill-hull')}
          </div>
          <button class="icon-btn" data-action="mute" aria-label="Toggle Sound" title="Toggle Music & SFX">
            ${state.muted ? 'Muted' : 'Sound'}
          </button>
        </div>
      </header>
    `;
  }

  private renderGauge(label: string, val: number, fillClass: string): string {
    return `
      <div class="mini-gauge" title="${label}: ${val}/100">
        <div class="mini-gauge-label"><span>${label}</span><span>${val}</span></div>
        <div class="mini-gauge-track">
          <div class="mini-gauge-fill ${fillClass}" style="width:${Math.max(0, Math.min(100, val))}%"></div>
        </div>
      </div>
    `;
  }

  private renderTitle(state: FleetState): string {
    return `
      <div class="title-screen">
        <section class="scroll-panel title-card">
          <span class="cinnabar-seal">Imperial Maritime Scroll · 1405–1433</span>
          <h1>Ming Treasure Fleet</h1>
          <div class="title-subtitle">Seven Voyages Across the Western Ocean</div>
          <p class="title-desc">
            Command the Nanjing shipyard as Imperial Quartermaster. Balance court budgets against
            northern frontier defense, time the Indian Ocean monsoons, weather fierce squalls and
            raiders, and return with envoys, rare aromatics, pearls, and the auspicious giraffe.
          </p>
          <div class="title-pillars">
            <span class="pillar-tag">Court Debates</span>
            <span class="pillar-tag">Monsoon Charting</span>
            <span class="pillar-tag">Port Diplomacy</span>
          </div>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; justify-content:center;">
            <button class="ming-btn" data-action="start-campaign">Begin First Voyage</button>
            <button class="ming-btn parchment compact" data-action="mute">${state.muted ? 'Sound: Off' : 'Sound: On'}</button>
          </div>
        </section>
      </div>
    `;
  }

  private renderCourtDebate(state: FleetState): string {
    const d = this.controller.getCurrentDebate();
    const canSilk = state.silk >= d.silkBribeCost;
    const canFavor = state.favor >= d.favorInvokeCost + 5;

    return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Nanjing Imperial Audience · Voyage ${d.voyage} (${d.year})</span>
              <h2 style="margin-top:4px;">Court Budget Debate</h2>
            </div>
            <div class="tribute-strip">
              <span class="tribute-pill">Score: ${state.score}</span>
            </div>
          </div>

          <div class="debate-layout">
            <div class="portrait-frame">
              <img src="assets/sprites/court_minister.png" alt="Ming Court Minister" />
            </div>
            <div class="speech-box">
              <strong>${escapeHtml(d.ministerTitle)}:</strong><br />
              ${escapeHtml(d.quote)}
            </div>
          </div>

          <div class="choice-grid">
            <button class="choice-card" data-debate="silk" ${canSilk ? '' : 'disabled'}>
              <div>
                <div class="choice-title">Appease with Fine Silk</div>
                <p class="choice-desc">Discreetly gift embroidered silk bolts to key ministry officials to secure full funding.</p>
              </div>
              <div class="choice-effect">Cost: ${d.silkBribeCost} Silk · Gain: +${d.baseSilverGrant} Silver, +6 Favor</div>
            </button>

            <button class="choice-card" data-debate="favor" ${canFavor ? '' : 'disabled'}>
              <div>
                <div class="choice-title">Invoke Imperial Favor</div>
                <p class="choice-desc">Call upon the Dragon Throne’s direct mandate to push an expanded fleet budget through.</p>
              </div>
              <div class="choice-effect">Cost: -${d.favorInvokeCost} Favor, -8 Frontier · Gain: +${d.baseSilverGrant + 40} Silver, +6 Prestige</div>
            </button>

            <button class="choice-card" data-debate="concede">
              <div>
                <div class="choice-title">Concede Frontier Funds</div>
                <p class="choice-desc">Yield part of your stipend to northern frontier garrisons to preserve court stability.</p>
              </div>
              <div class="choice-effect">Gain: +${Math.max(80, d.baseSilverGrant - d.frontierConcedeSilverLoss)} Silver, +14 Frontier, +4 Favor</div>
            </button>
          </div>
        </section>
      </main>
    `;
  }

  private renderOutfitting(state: FleetState): string {
    const upgradeKeys: UpgradeId[] = ['compass', 'starboard', 'bulkheads'];

    return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Longjiang Imperial Shipyard</span>
              <h2 style="margin-top:4px;">Outfit the Treasure Fleet</h2>
            </div>
            <div class="tribute-strip">
              <span class="tribute-pill">Treasury: ${state.silver} Silver</span>
              <span class="tribute-pill">Ports Unlocked: ${this.getUnlockedPortNames(state)}</span>
            </div>
          </div>

          <div class="outfit-grid">
            <div class="outfit-section">
              <h3>Diplomatic Cargo & Fleet Supplies</h3>
              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Blue-and-White Porcelain (${state.porcelain})</span>
                  <span class="supply-hint">Prized diplomatic gift for aromatics & gems</span>
                </div>
                <button class="ming-btn parchment compact" data-buy="porcelain" ${state.silver < SUPPLY_PRICES.porcelain ? 'disabled' : ''}>
                  +1 (${SUPPLY_PRICES.porcelain} Ag)
                </button>
              </div>

              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Imperial Fine Silk (${state.silk})</span>
                  <span class="supply-hint">Secures envoys, giraffes & court appeasement</span>
                </div>
                <button class="ming-btn parchment compact" data-buy="silk" ${state.silver < SUPPLY_PRICES.silk ? 'disabled' : ''}>
                  +1 (${SUPPLY_PRICES.silk} Ag)
                </button>
              </div>

              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Fresh-Water Ships (${state.water}/${state.maxWater})</span>
                  <span class="supply-hint">Essential to cross open Indian Ocean legs</span>
                </div>
                <button class="ming-btn secondary compact" data-buy="water" ${state.silver < SUPPLY_PRICES.water || state.water >= state.maxWater ? 'disabled' : ''}>
                  +25 (${SUPPLY_PRICES.water} Ag)
                </button>
              </div>

              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Caulk & Repair Hull (${state.hull}/100)</span>
                  <span class="supply-hint">Restore teak planking and bamboo-batten masts</span>
                </div>
                <button class="ming-btn cobalt compact" data-buy="hull" ${state.silver < SUPPLY_PRICES.hullRepair || state.hull >= 100 ? 'disabled' : ''}>
                  +25 (${SUPPLY_PRICES.hullRepair} Ag)
                </button>
              </div>
            </div>

            <div class="outfit-section">
              <h3>Ming Navigation & Ship Engineering</h3>
              ${upgradeKeys
                .map((uid) => {
                  const cfg = UPGRADES[uid];
                  const owned = state.upgrades[uid];
                  return `
                    <div class="supply-row">
                      <div class="supply-info">
                        <span class="supply-name">${cfg.name}</span>
                        <span class="supply-hint">${cfg.shortBenefit}</span>
                      </div>
                      ${
                        owned
                          ? `<span class="upgrade-badge">Equipped</span>`
                          : `<button class="ming-btn compact" data-upgrade="${uid}" ${state.silver < cfg.cost ? 'disabled' : ''}>${cfg.cost} Ag</button>`
                      }
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="panel-footer">
            <span class="panel-lead">Tip: Pack at least 50+ Fresh Water and mixed Porcelain & Silk before sailing westward.</span>
            <button class="ming-btn" data-action="depart">Set Sail to Maritime Chart →</button>
          </div>
        </section>
      </main>
    `;
  }

  private renderChartDock(state: FleetState): string {
    const current = PORTS[state.currentPort];
    const reachable = this.controller.getReachablePorts();
    const cargoCount =
      state.cargoTributes.envoys +
      state.cargoTributes.giraffes +
      state.cargoTributes.aromatics +
      state.cargoTributes.gemstones;

    return `
      <div style="flex:1; pointer-events:none;"></div>
      <footer class="scroll-panel chart-dock">
        <div class="dock-status">
          <div class="dock-title">Anchored: ${current.name} (${current.region})</div>
          <div class="dock-sub">
            Tribute Hold: ${cargoCount} items · Tap a port pin on the chart or choose below.
          </div>
        </div>

        <div class="route-buttons">
          ${reachable
            .map((pid) => {
              const p = PORTS[pid];
              const leg = this.controller.computeLegStats(state.currentPort, pid);
              const isHome = pid === 'nanjing';
              return `
                <button class="route-chip ${isHome ? 'return-home' : ''}" data-sail="${pid}">
                  <span class="route-chip-name">${isHome ? 'Return to ' : 'Sail to '}${p.name}</span>
                  <span class="route-chip-meta ${leg.favorableWind ? '' : 'headwind'}">
                    ${leg.favorableWind ? 'With Monsoon' : 'Headwind!'} · -${leg.waterCost} Water
                  </span>
                </button>
              `;
            })
            .join('')}
          <button class="ming-btn parchment compact" data-action="wait-monsoon" title="Wait for the monsoon wind to reverse (-5 Water, -2 Frontier)">
            Shift Monsoon
          </button>
        </div>
      </footer>
    `;
  }

  private renderSailingBanner(state: FleetState): string {
    const dest = state.sailing ? PORTS[state.sailing.toPort].name : 'Port';
    return `
      <div style="flex:1; pointer-events:none;"></div>
      <footer class="scroll-panel chart-dock" style="justify-content:center;">
        <div class="dock-title">Sailing toward ${dest}… ${state.sailing?.favorableWind ? 'Ribbed sails catch the monsoon wind!' : 'Tacking hard against headwinds!'}</div>
      </footer>
    `;
  }

  private renderEncounter(state: FleetState): string {
    const enc = state.encounter;
    if (!enc) return '';

    if (enc.resolved) {
      return `
        <main class="stage-center">
          <section class="scroll-panel panel-medium">
            <div class="panel-header">
              <h2>${escapeHtml(enc.title)} — Outcome</h2>
            </div>
            <p class="panel-lead" style="font-size:15px; color:var(--ink);">${escapeHtml(enc.outcomeText ?? '')}</p>
            <div class="panel-footer" style="justify-content:flex-end;">
              <button class="ming-btn" data-action="continue-sail">Resume Voyage →</button>
            </div>
          </section>
        </main>
      `;
    }

    if (enc.kind === 'squall') {
      const leftPct = (enc.sweetMin * 100).toFixed(1);
      const widthPct = ((enc.sweetMax - enc.sweetMin) * 100).toFixed(1);
      return `
        <main class="stage-center">
          <section class="scroll-panel panel-medium">
            <div class="panel-header">
              <div>
                <span class="cinnabar-seal">At-Sea Hazard</span>
                <h2 style="margin-top:4px;">${escapeHtml(enc.title)}</h2>
              </div>
            </div>
            <p class="panel-lead">${escapeHtml(enc.description)}</p>
            <div class="squall-meter-wrap">
              <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700;">
                <span>Helm Trim Timing</span>
                <span>${state.upgrades.starboard ? 'Star-Altitude Board: Wide Safe Zone' : 'Hit the Celadon Zone!'}</span>
              </div>
              <div class="squall-track">
                <div class="squall-sweetspot" style="left:${leftPct}%; width:${widthPct}%;"></div>
                <div class="squall-needle" id="squall-needle" style="left:${(enc.needlePos * 100).toFixed(1)}%;"></div>
              </div>
            </div>
            <div class="panel-footer">
              <button class="ming-btn" data-squall="trim">Trim Sails Now! (Space)</button>
              <button class="ming-btn cobalt compact" data-squall="bulkheads">
                Seal Bulkheads (${state.upgrades.bulkheads ? '-5 Hull' : '-10 Hull'}, -4 Water)
              </button>
            </div>
          </section>
        </main>
      `;
    }

    // Coastal Raiders encounter
    return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Strait Ambush</span>
              <h2 style="margin-top:4px;">${escapeHtml(enc.title)}</h2>
            </div>
          </div>
          <div class="debate-layout">
            <div class="portrait-frame">
              <img src="assets/sprites/raider_junk.png" alt="Hostile Coastal Raider Junk" />
            </div>
            <p class="panel-lead" style="font-size:15px;">${escapeHtml(enc.description)}</p>
          </div>
          <div class="choice-grid">
            <button class="choice-card" data-raider="evade">
              <div>
                <div class="choice-title">Evade via Navigation</div>
                <p class="choice-desc">Thread the outer shoals to shake off the lighter raider craft.</p>
              </div>
              <div class="choice-effect">${state.upgrades.compass || state.upgrades.starboard ? 'Guaranteed Clean Escape (+5 Prestige)' : 'Risky without Compass (-16 Hull)'}</div>
            </button>
            <button class="choice-card" data-raider="deter">
              <div>
                <div class="choice-title">Deter with Fleet Prestige</div>
                <p class="choice-desc">Sound the war gongs and unfurl imperial dragon banners.</p>
              </div>
              <div class="choice-effect">${state.maritimePrestige >= 35 ? 'Prestige ≥ 35: Raiders Flee! (+6 Prestige)' : 'Need 35 Prestige (Otherwise -20 Hull)'}</div>
            </button>
            <button class="choice-card" data-raider="parley">
              <div>
                <div class="choice-title">Bribe Safe Passage</div>
                <p class="choice-desc">Toss silk or silver to clear the strait without risking the hulls.</p>
              </div>
              <div class="choice-effect">${state.silk >= 1 ? 'Cost: 1 Fine Silk · Zero Hull Damage' : 'Cost: up to 40 Silver · Zero Hull Damage'}</div>
            </button>
          </div>
        </section>
      </main>
    `;
  }

  private renderPortDioramaPanel(state: FleetState): string {
    const port = PORTS[state.currentPort];
    return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">${escapeHtml(port.region)}</span>
              <h2 style="margin-top:4px;">${escapeHtml(port.name)} — ${escapeHtml(port.title)}</h2>
            </div>
            <div class="tribute-strip">
              <span class="tribute-pill">Envoys: ${state.cargoTributes.envoys}</span>
              <span class="tribute-pill">Giraffes: ${state.cargoTributes.giraffes}</span>
              <span class="tribute-pill">Aromatics: ${state.cargoTributes.aromatics}</span>
              <span class="tribute-pill">Gems: ${state.cargoTributes.gemstones}</span>
            </div>
          </div>

          <p class="panel-lead"><strong>${escapeHtml(port.rulerName)}:</strong> “${escapeHtml(port.greeting)}”</p>

          <div class="trade-grid">
            ${port.trades
              .map((t) => {
                const done = state.completedTradesThisVoyage.includes(t.id);
                const canAfford =
                  state.porcelain >= t.costPorcelain && state.silk >= t.costSilk;
                const costParts: string[] = [];
                if (t.costPorcelain > 0) costParts.push(`${t.costPorcelain} Porcelain`);
                if (t.costSilk > 0) costParts.push(`${t.costSilk} Silk`);

                return `
                  <div class="trade-card ${t.featured ? 'featured' : ''}">
                    <div class="trade-top">
                      ${t.spritePath ? `<img class="trade-thumb" src="${t.spritePath}" alt="${escapeHtml(t.label)}" />` : ''}
                      <div>
                        <div class="choice-title">${escapeHtml(t.label)}</div>
                        <div class="supply-hint">+${t.rewardAmount} ${t.rewardType} · +${t.prestigeBonus} Prestige</div>
                      </div>
                    </div>
                    <p class="choice-desc">${escapeHtml(t.description)}</p>
                    <button class="ming-btn ${t.featured ? '' : 'secondary'} compact" data-trade="${t.id}" ${done || !canAfford ? 'disabled' : ''}>
                      ${done ? 'Secured Aboard' : `Exchange (${costParts.join(' + ')})`}
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="panel-footer">
            <button class="ming-btn cobalt compact" data-action="refill-water" ${state.silver < port.waterRefillCost || state.water >= state.maxWater ? 'disabled' : ''}>
              Refill +40 Fresh Water (${port.waterRefillCost} Ag)
            </button>
            <button class="ming-btn" data-action="leave-port">Return to Maritime Chart →</button>
          </div>
        </section>
      </main>
    `;
  }

  private renderVoyageSummary(state: FleetState): string {
    const s = state.lastSummary;
    if (!s) return '';
    return `
      <main class="stage-center">
        <section class="scroll-panel panel-medium">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Return to Nanjing</span>
              <h2 style="margin-top:4px;">Voyage ${s.voyage} (${s.year}) Complete!</h2>
            </div>
            <span class="tribute-pill">+${s.scoreEarned} Score</span>
          </div>
          <p class="panel-lead" style="font-size:15px; color:var(--ink);">${escapeHtml(s.summaryNote)}</p>
          <div class="tribute-strip">
            <span class="tribute-pill">Envoys: ${s.envoysReturned}</span>
            <span class="tribute-pill">Giraffes: ${s.giraffesReturned}</span>
            <span class="tribute-pill">Aromatics: ${s.aromaticsReturned}</span>
            <span class="tribute-pill">Gems & Pearls: ${s.gemstonesReturned}</span>
          </div>
          <div class="panel-lead">
            Court Impact: <strong>+${s.prestigeEarned} Maritime Prestige</strong> ·
            <strong>${s.favorEarned >= 0 ? '+' : ''}${s.favorEarned} Imperial Favor</strong>
          </div>
          <div class="panel-footer" style="justify-content:flex-end;">
            <button class="ming-btn" data-action="next-voyage">Prepare Voyage ${s.voyage + 1} →</button>
          </div>
        </section>
      </main>
    `;
  }

  private renderVictory(state: FleetState): string {
    return `
      <main class="stage-center">
        <section class="scroll-panel panel-medium" style="text-align:center; align-items:center;">
          <span class="cinnabar-seal">Dynastic Triumph · 1405–1433</span>
          <h2>Seven Grand Voyages Completed!</h2>
          <p class="panel-lead" style="font-size:15px; color:var(--ink);">
            Your colossal treasure fleet linked Nanjing with Malacca, Calicut, Hormuz, and East Africa,
            leaving an immortal scroll of maritime diplomacy and navigation.
          </p>
          <div class="tribute-strip" style="justify-content:center;">
            <span class="tribute-pill">Final Score: ${state.score}</span>
            <span class="tribute-pill">Envoys: ${state.totalTributes.envoys}</span>
            <span class="tribute-pill">Giraffes: ${state.totalTributes.giraffes}</span>
            <span class="tribute-pill">Aromatics: ${state.totalTributes.aromatics}</span>
            <span class="tribute-pill">Gems: ${state.totalTributes.gemstones}</span>
          </div>
          <button class="ming-btn" data-action="start-campaign">Sail a New Campaign</button>
        </section>
      </main>
    `;
  }

  private renderGameOver(state: FleetState): string {
    return `
      <main class="stage-center">
        <section class="scroll-panel panel-medium" style="text-align:center; align-items:center;">
          <span class="cinnabar-seal">Imperial Recall Decree</span>
          <h2>Expedition Halted (Voyage ${state.voyage})</h2>
          <p class="panel-lead" style="font-size:15px; color:var(--ink);">
            ${escapeHtml(state.gameoverReason ?? 'The Ming court has suspended the maritime expeditions.')}
          </p>
          <div class="tribute-strip" style="justify-content:center;">
            <span class="tribute-pill">Expedition Score: ${state.score}</span>
            <span class="tribute-pill">Prestige: ${state.maritimePrestige}</span>
          </div>
          <button class="ming-btn" data-action="start-campaign">Begin New Expedition</button>
        </section>
      </main>
    `;
  }

  private getUnlockedPortNames(state: FleetState): string {
    return Object.values(PORTS)
      .filter((p) => p.id !== 'nanjing' && p.unlockVoyage <= state.voyage)
      .map((p) => p.name)
      .join(', ');
  }

  private bindEvents(state: FleetState): void {
    this.needleEl = this.root.querySelector('#squall-needle');

    this.root.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.onUserGesture();
        const action = btn.dataset.action;
        if (action === 'start-campaign') {
          this.controller.startNewCampaign();
        } else if (action === 'mute') {
          this.onToggleMute();
        } else if (action === 'depart') {
          this.controller.departShipyard();
        } else if (action === 'wait-monsoon') {
          this.controller.waitForMonsoonShift();
        } else if (action === 'continue-sail') {
          this.controller.continueAfterEncounter();
        } else if (action === 'refill-water') {
          this.controller.refillWaterAtPort();
        } else if (action === 'leave-port') {
          this.controller.leavePortToChart();
        } else if (action === 'next-voyage') {
          this.controller.advanceToNextVoyage();
        }

        if (btn.dataset.debate) {
          this.controller.resolveCourtDebate(btn.dataset.debate as 'silk' | 'favor' | 'concede');
        }
        if (btn.dataset.buy) {
          this.controller.buySupply(btn.dataset.buy as 'porcelain' | 'silk' | 'water' | 'hull');
        }
        if (btn.dataset.upgrade) {
          this.controller.buyUpgrade(btn.dataset.upgrade as UpgradeId);
        }
        if (btn.dataset.sail) {
          this.controller.sailToPort(btn.dataset.sail as PortId);
        }
        if (btn.dataset.squall) {
          this.controller.resolveSquallAction(btn.dataset.squall as 'trim' | 'bulkheads');
        }
        if (btn.dataset.raider) {
          this.controller.resolveRaiderAction(btn.dataset.raider as 'evade' | 'deter' | 'parley');
        }
        if (btn.dataset.trade) {
          this.controller.executePortTrade(btn.dataset.trade);
        }
      });
    });

    // Keep state reference live
    void state;
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
