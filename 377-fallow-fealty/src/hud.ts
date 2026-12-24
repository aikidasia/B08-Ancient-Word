import {
  CROP_SPECS,
  FEAST_COST_GRAIN,
  FEAST_LOYALTY_GAIN,
  LABOR_SPECS,
  MILL_FEE_SPECS,
  REPAIR_COST_GRAIN,
  REPAIR_GAIN,
  SEASON_COLORS,
  SEASON_LABELS,
  getProjectedFieldYield,
  getProjectedTotalHarvest,
  getWinterRationCost,
  isFieldExhausted,
} from './sim';
import type {
  CropType,
  FieldState,
  InteractableId,
  LaborTier,
  ManorState,
  MillFeeTier,
  WinterRationChoice,
} from './types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onContinueEndless: () => void;
  onAdvanceSeason: () => void;
  onAssignCrop: (fieldId: FieldState['id'], crop: CropType) => void;
  onSetMillFee: (tier: MillFeeTier) => void;
  onSetLaborDays: (days: LaborTier) => void;
  onRepairMill: () => void;
  onHostBanquet: () => void;
  onAllocateWinter: (choice: WinterRationChoice) => void;
  onSelectLocation: (id: InteractableId | null) => void;
  onToggleMute: () => boolean;
}

export class ManorHud {
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private titleScreen = document.getElementById('title-screen')!;
  private inspectorCard = document.getElementById('inspector-card')!;
  private ledgerModal = document.getElementById('ledger-modal')!;
  private ledgerBody = document.getElementById('ledger-body')!;
  private endModal = document.getElementById('end-modal')!;
  private endCard = document.getElementById('end-card')!;
  private toastBanner = document.getElementById('toast-banner')!;
  private soilStrip = document.getElementById('soil-strip')!;

  private elSeasonDot = document.getElementById('season-dot')!;
  private elSeason = document.getElementById('hud-season')!;
  private elGoal = document.getElementById('hud-goal')!;
  private elGrain = document.getElementById('hud-grain')!;
  private elSerfs = document.getElementById('hud-serfs')!;
  private elLoyalty = document.getElementById('hud-loyalty')!;
  private elMill = document.getElementById('hud-mill')!;
  private elQuota = document.getElementById('hud-quota')!;
  private elControlHint = document.getElementById('control-hint')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnAdvance = document.getElementById('btn-advance') as HTMLButtonElement;
  private btnLedger = document.getElementById('btn-ledger') as HTMLButtonElement;
  private btnLedgerClose = document.getElementById('btn-ledger-close') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private activeInspector: InteractableId | null = null;
  private activeLedgerTab: 'fields' | 'feudal' | 'chronicle' = 'fields';
  private toastTimer: number | null = null;
  private lastState: ManorState | null = null;
  private abortController = new AbortController();

  constructor(private callbacks: HudCallbacks) {
    this.btnStart.disabled = false;
    this.bindStaticEvents();
    this.updateDeviceHint();
  }

  public destroy(): void {
    this.abortController.abort();
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }

  private updateDeviceHint(): void {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    this.elControlHint.textContent = isTouch
      ? 'Tap lanes to walk \u2022 Tap fields & buildings to manage'
      : 'WASD / Arrows or Click to walk \u2022 Click fields & buildings to manage';
  }

  private bindStaticEvents(): void {
    const sig = { signal: this.abortController.signal };

    this.btnStart.addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        this.callbacks.onStart();
      },
      sig,
    );

    // Also allow tapping anywhere on title backdrop to start
    this.titleScreen.addEventListener(
      'click',
      (e) => {
        if (e.target === this.titleScreen) {
          this.callbacks.onStart();
        }
      },
      sig,
    );

    this.btnAdvance.addEventListener(
      'click',
      () => {
        this.callbacks.onAdvanceSeason();
      },
      sig,
    );

    this.btnLedger.addEventListener(
      'click',
      () => {
        this.toggleLedger(true);
      },
      sig,
    );

    this.btnLedgerClose.addEventListener(
      'click',
      () => {
        this.toggleLedger(false);
      },
      sig,
    );

    this.ledgerModal.addEventListener(
      'click',
      (e) => {
        if (e.target === this.ledgerModal) this.toggleLedger(false);
      },
      sig,
    );

    const tabButtons = Array.from(this.ledgerModal.querySelectorAll<HTMLButtonElement>('[data-ledger-tab]'));
    for (const btn of tabButtons) {
      btn.addEventListener(
        'click',
        () => {
          const tab = btn.dataset.ledgerTab as 'fields' | 'feudal' | 'chronicle';
          this.activeLedgerTab = tab;
          for (const b of tabButtons) {
            b.classList.toggle('btn-active', b === btn);
          }
          if (this.lastState) this.renderLedgerBody(this.lastState);
        },
        sig,
      );
    }

    this.btnMute.addEventListener(
      'click',
      () => {
        const muted = this.callbacks.onToggleMute();
        this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
      },
      sig,
    );
  }

  public setMutedLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  public showToast(message: string, durationMs = 3600): void {
    this.toastBanner.textContent = message;
    this.toastBanner.classList.add('visible');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
      this.toastTimer = null;
    }, durationMs);
  }

  public toggleLedger(force?: boolean): void {
    const show = force !== undefined ? force : this.ledgerModal.classList.contains('hidden');
    this.ledgerModal.classList.toggle('hidden', !show);
    if (show && this.lastState) {
      this.renderLedgerBody(this.lastState);
    }
  }

  public isModalOpen(): boolean {
    return !this.ledgerModal.classList.contains('hidden') || !this.endModal.classList.contains('hidden');
  }

  public setInspector(id: InteractableId | null): void {
    this.activeInspector = id;
    if (id !== null) {
      this.toastBanner.classList.remove('visible');
    }
    if (this.lastState) {
      this.renderInspector(this.lastState);
    }
  }

  public getInspector(): InteractableId | null {
    return this.activeInspector;
  }

  public sync(state: ManorState): void {
    this.lastState = state;

    const isTitle = state.screen === 'title';
    const isPlaying = state.screen === 'playing';
    const isEnd = state.screen === 'victory' || state.screen === 'gameover';

    this.titleScreen.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.hudBottom.classList.toggle('hidden', !isPlaying);
    this.endModal.classList.toggle('hidden', !isEnd);

    if (isTitle) {
      this.inspectorCard.classList.add('hidden');
      this.ledgerModal.classList.add('hidden');
      return;
    }

    // Top stats
    this.elSeasonDot.style.background = SEASON_COLORS[state.season];
    this.elSeason.textContent = `${SEASON_LABELS[state.season]}, Year ${state.year}`;
    this.elGoal.textContent = state.endlessMode
      ? `Endless Chronicle \u2022 Score ${state.score}`
      : `Year ${Math.min(state.year, state.targetYears)} of ${state.targetYears} \u2022 Strikes ${state.lordStrikes}/2`;

    this.elGrain.textContent = `${state.grain} bu`;
    this.elGrain.className = `stat-value ${state.grain >= state.lordQuota ? 'stat-good' : state.grain < 25 ? 'stat-bad' : 'stat-warn'}`;

    this.elSerfs.textContent = `${state.serfs}`;
    this.elSerfs.className = `stat-value ${state.serfs >= 10 ? 'stat-good' : state.serfs <= 4 ? 'stat-bad' : 'stat-warn'}`;

    this.elLoyalty.textContent = `${state.loyalty}%`;
    this.elLoyalty.className = `stat-value ${state.loyalty >= 65 ? 'stat-good' : state.loyalty < 38 ? 'stat-bad' : 'stat-warn'}`;

    this.elMill.textContent = `${state.millCondition}%`;
    this.elMill.className = `stat-value ${state.millCondition >= 70 ? 'stat-good' : state.millCondition < 40 ? 'stat-bad' : 'stat-warn'}`;

    this.elQuota.textContent = `${state.lordQuota} bu`;
    this.elQuota.className = `stat-value ${state.lordStrikes > 0 ? 'stat-bad' : ''}`;

    // Advance button label
    if (state.season === 'spring') {
      this.btnAdvance.textContent = 'Plant & Enter Summer \u2192';
      this.btnAdvance.className = 'btn btn-forest';
    } else if (state.season === 'summer') {
      this.btnAdvance.textContent = 'Reap Autumn Harvest \u2192';
      this.btnAdvance.className = 'btn btn-primary';
    } else if (state.season === 'autumn') {
      this.btnAdvance.textContent = 'Brace for Winter \u2192';
      this.btnAdvance.className = 'btn btn-frost';
    } else if (!state.winterRationsAllocated) {
      this.btnAdvance.textContent = 'Allocate Winter Reserves!';
      this.btnAdvance.className = 'btn btn-primary';
    } else {
      this.btnAdvance.textContent = `Dawn Year ${state.year + 1} Spring \u2192`;
      this.btnAdvance.className = 'btn btn-forest';
    }

    this.renderSoilStrip(state);
    this.renderInspector(state);
    if (!this.ledgerModal.classList.contains('hidden')) {
      this.renderLedgerBody(state);
    }
    if (isEnd) {
      this.renderEndModal(state);
    }
  }

  private renderSoilStrip(state: ManorState): void {
    this.soilStrip.innerHTML = '';
    for (const f of state.fields) {
      const exhausted = isFieldExhausted(f);
      const chip = document.createElement('div');
      chip.className = 'soil-chip';
      const barColor = f.nitrogen >= 60 ? '#3b823f' : f.nitrogen >= 38 ? '#c98a22' : '#a82c2c';
      chip.innerHTML = `
        <div class="soil-chip-head">
          <span>${f.name.replace(' Field', '')}</span>
          <span style="color:${barColor}">${f.nitrogen}% N</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${f.nitrogen}%;background:${barColor}"></div></div>
        <div class="soil-chip-crop">${CROP_SPECS[f.crop].shortLabel}${exhausted ? ' \u26A0 Wilted' : ''}</div>
      `;
      chip.addEventListener('click', () => {
        this.callbacks.onSelectLocation(f.id);
      });
      this.soilStrip.appendChild(chip);
    }
  }

  private renderInspector(state: ManorState): void {
    if (!this.activeInspector || state.screen !== 'playing') {
      this.inspectorCard.classList.add('hidden');
      return;
    }

    this.inspectorCard.classList.remove('hidden');

    if (this.activeInspector === 'field_north' || this.activeInspector === 'field_west' || this.activeInspector === 'field_south') {
      const field = state.fields.find((f) => f.id === this.activeInspector)!;
      this.renderFieldInspector(state, field);
    } else if (this.activeInspector === 'watermill') {
      this.renderWatermillInspector(state);
    } else if (this.activeInspector === 'manor_hall') {
      this.renderManorHallInspector(state);
    } else if (this.activeInspector === 'cottages') {
      this.renderCottagesInspector(state);
    }
  }

  private renderFieldInspector(state: ManorState, field: FieldState): void {
    const canPlant = state.season === 'spring';
    const exhausted = isFieldExhausted(field);
    const projected = getProjectedFieldYield(state, field);
    const barColor = field.nitrogen >= 60 ? '#3b823f' : field.nitrogen >= 38 ? '#c98a22' : '#a82c2c';

    this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">${field.name}</h2>
          <div class="card-sub">Strip-Farmed Plot &bull; ${CROP_SPECS[field.crop].label}</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section">
        <div class="section-label">Soil Nitrogen Fertility: ${field.nitrogen}%</div>
        <div class="bar-track" style="height:10px;margin-bottom:6px;">
          <div class="bar-fill" style="width:${field.nitrogen}%;background:${barColor}"></div>
        </div>
        <div style="font-size:13px;color:var(--ink-muted);">
          Consecutive cropped years: <strong>${field.consecutiveCrops}</strong> &bull;
          Projected yield: <strong>${projected} bu</strong>
        </div>
      </div>

      ${exhausted ? `
        <div class="card-section warn-box">
          <strong>Exhausted Soil!</strong> Skipping the fallow cycle has wilted these strips. Rotate to <strong>Fallow Pasture</strong> next Spring to restore nitrogen.
        </div>
      ` : ''}

      <div class="card-section">
        <div class="section-label">${canPlant ? 'Assign Crop for Year ' + state.year : 'Crop Rotation (Changes in Spring)'}</div>
        <div class="choice-grid" id="crop-choices"></div>
      </div>
    `;

    this.inspectorCard.querySelector('#insp-close')!.addEventListener('click', () => {
      this.callbacks.onSelectLocation(null);
    });

    const container = this.inspectorCard.querySelector('#crop-choices')!;
    (['wheat', 'oats', 'fallow'] as CropType[]).forEach((cropKey) => {
      const spec = CROP_SPECS[cropKey];
      const btn = document.createElement('button');
      btn.className = `btn choice-btn ${field.crop === cropKey ? 'btn-active' : ''}`;
      btn.disabled = !canPlant;
      btn.innerHTML = `
        <span class="choice-btn-title">${spec.label}</span>
        <span class="choice-btn-desc">${spec.summary}</span>
      `;
      btn.addEventListener('click', () => {
        this.callbacks.onAssignCrop(field.id, cropKey);
      });
      container.appendChild(btn);
    });
  }

  private renderWatermillInspector(state: ManorState): void {
    const canRepair = state.millCondition < 100 && state.grain >= REPAIR_COST_GRAIN;
    const eff = Math.round((0.55 + (state.millCondition / 100) * 0.45) * 100);

    this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Stone Watermill</h2>
          <div class="card-sub">Milling Efficiency: ${eff}% &bull; Condition: ${state.millCondition}%</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section">
        <div class="section-label">Mill Wheel &amp; Stone Repair</div>
        <button class="btn btn-forest" style="width:100%;" id="btn-repair-mill" ${canRepair ? '' : 'disabled'}>
          Repair Watermill (+${REPAIR_GAIN}% cond, costs ${REPAIR_COST_GRAIN} bu)
        </button>
      </div>

      <div class="card-section">
        <div class="section-label">Peasant Mill Fee (Banality Toll)</div>
        <div class="choice-row" id="mill-fee-row"></div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-top:6px;">
          Current toll adds <strong>+${MILL_FEE_SPECS[state.millFee].bonusGrain} bu</strong> at Autumn harvest
          and shifts loyalty <strong>${MILL_FEE_SPECS[state.millFee].loyaltyPerSeason > 0 ? '+' : ''}${MILL_FEE_SPECS[state.millFee].loyaltyPerSeason}%</strong> per season.
        </div>
      </div>
    `;

    this.inspectorCard.querySelector('#insp-close')!.addEventListener('click', () => {
      this.callbacks.onSelectLocation(null);
    });
    this.inspectorCard.querySelector('#btn-repair-mill')!.addEventListener('click', () => {
      this.callbacks.onRepairMill();
    });

    const row = this.inspectorCard.querySelector('#mill-fee-row')!;
    (['low', 'medium', 'high'] as MillFeeTier[]).forEach((tier) => {
      const spec = MILL_FEE_SPECS[tier];
      const btn = document.createElement('button');
      btn.className = `btn btn-sm ${state.millFee === tier ? 'btn-active' : ''}`;
      btn.innerHTML = `${spec.label}<br><small>${spec.rateText}</small>`;
      btn.addEventListener('click', () => this.callbacks.onSetMillFee(tier));
      row.appendChild(btn);
    });
  }

  private renderManorHallInspector(state: ManorState): void {
    const projectedHarvest = getProjectedTotalHarvest(state);
    const isAutumn = state.season === 'autumn';
    const isWinter = state.season === 'winter';
    const canFeast = isAutumn && !state.feastHeldThisAutumn && state.grain >= FEAST_COST_GRAIN;

    let seasonalHtml = '';
    if (isWinter) {
      const fullCost = getWinterRationCost(state, 'full');
      const halfCost = getWinterRationCost(state, 'half');
      seasonalHtml = `
        <div class="card-section warn-box">
          <strong>Winter Blizzard Crisis!</strong> Allocate emergency granary reserves for your ${state.serfs} serfs before Spring.
        </div>
        <div class="card-section">
          <div class="section-label">Emergency Granary Reserves ${state.winterRationsAllocated ? '(Allocated)' : ''}</div>
          <div class="choice-grid" id="winter-choices">
            <button class="btn choice-btn ${state.winterChoice === 'full' ? 'btn-active' : ''}" data-winter="full" ${state.winterRationsAllocated || state.grain < fullCost ? 'disabled' : ''}>
              <span class="choice-btn-title">Full Rations (${fullCost} bu)</span>
              <span class="choice-btn-desc">Warm hearths &amp; full loaves. Serf Loyalty +8%.</span>
            </button>
            <button class="btn choice-btn ${state.winterChoice === 'half' ? 'btn-active' : ''}" data-winter="half" ${state.winterRationsAllocated || state.grain < halfCost ? 'disabled' : ''}>
              <span class="choice-btn-title">Half Rations (${halfCost} bu)</span>
              <span class="choice-btn-desc">Stretch the granary. Serf Loyalty -9%.</span>
            </button>
            <button class="btn choice-btn ${state.winterChoice === 'none' ? 'btn-active' : ''}" data-winter="none" ${state.winterRationsAllocated ? 'disabled' : ''}>
              <span class="choice-btn-title">Withhold Reserves (0 bu)</span>
              <span class="choice-btn-desc">Save grain for Spring. Loyalty -24%, risk charter-town flight.</span>
            </button>
          </div>
        </div>
      `;
    } else if (isAutumn) {
      seasonalHtml = `
        <div class="card-section">
          <div class="section-label">Autumn Harvest Banquet</div>
          <button class="btn btn-primary" style="width:100%;" id="btn-feast" ${canFeast ? '' : 'disabled'}>
            ${state.feastHeldThisAutumn ? 'Banquet Celebrated This Autumn!' : `Host Harvest Banquet (${FEAST_COST_GRAIN} bu \u2192 +${FEAST_LOYALTY_GAIN}% Loyalty)`}
          </button>
        </div>
      `;
    }

    this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Manor Hall &amp; Granary</h2>
          <div class="card-sub">Feudal Dues &bull; Granary: ${state.grain} bu</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section info-box">
        <strong>Lord's Autumn Quota:</strong> ${state.lordQuota} bu/year (Strikes: ${state.lordStrikes}/2)<br>
        <strong>Projected Harvest:</strong> ~${projectedHarvest} bu
      </div>

      <div class="card-section">
        <div class="section-label">Serf Labor-Day Obligations</div>
        <div class="choice-row" id="labor-row"></div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-top:6px;">
          Output factor: <strong>${Math.round(LABOR_SPECS[state.laborDays].mult * 100)}%</strong> &bull;
          Loyalty drift: <strong>${LABOR_SPECS[state.laborDays].loyaltyPerSeason > 0 ? '+' : ''}${LABOR_SPECS[state.laborDays].loyaltyPerSeason}%</strong>/season.
        </div>
      </div>

      ${seasonalHtml}
    `;

    this.inspectorCard.querySelector('#insp-close')!.addEventListener('click', () => {
      this.callbacks.onSelectLocation(null);
    });

    const laborRow = this.inspectorCard.querySelector('#labor-row')!;
    ([2, 3, 4] as LaborTier[]).forEach((days) => {
      const btn = document.createElement('button');
      btn.className = `btn btn-sm ${state.laborDays === days ? 'btn-active' : ''}`;
      btn.textContent = LABOR_SPECS[days].label;
      btn.addEventListener('click', () => this.callbacks.onSetLaborDays(days));
      laborRow.appendChild(btn);
    });

    const feastBtn = this.inspectorCard.querySelector('#btn-feast');
    if (feastBtn) {
      feastBtn.addEventListener('click', () => this.callbacks.onHostBanquet());
    }

    const winterBtns = this.inspectorCard.querySelectorAll<HTMLButtonElement>('[data-winter]');
    winterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onAllocateWinter(btn.dataset.winter as WinterRationChoice);
      });
    });
  }

  private renderCottagesInspector(state: ManorState): void {
    const flightRisk = state.loyalty < 36;
    this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Peasant Cottages</h2>
          <div class="card-sub">${state.serfs} Serf Households &bull; Loyalty ${state.loyalty}%</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section ${flightRisk ? 'warn-box' : 'info-box'}">
        ${
          flightRisk
            ? '<strong>Flight to Charter Towns!</strong> Loyalty is below 36%. Over-taxed serfs are slipping south to seek freedom in growing charter towns. Lower fees, ease labor days, or host an Autumn Harvest Banquet!'
            : state.loyalty >= 82
            ? '<strong>Content Village:</strong> High loyalty keeps labor strong and attracts new peasant families each Spring.'
            : '<strong>Steady Hearths:</strong> Serfs tend both their own strips and the Lord\'s demesne in exchange for protection and fair customs.'
        }
      </div>

      <div class="card-section" style="font-size:13.5px;line-height:1.45;">
        <strong>Current Obligations:</strong><br>
        &bull; Labor Days: <strong>${LABOR_SPECS[state.laborDays].label}</strong> (Manor Hall)<br>
        &bull; Mill Fee: <strong>${MILL_FEE_SPECS[state.millFee].label} (${MILL_FEE_SPECS[state.millFee].rateText})</strong> (Watermill)<br>
        &bull; Winter Rations Needed: <strong>${state.serfs * 2} bu</strong> (Full) / <strong>${state.serfs} bu</strong> (Half)
      </div>
    `;

    this.inspectorCard.querySelector('#insp-close')!.addEventListener('click', () => {
      this.callbacks.onSelectLocation(null);
    });
  }

  private renderLedgerBody(state: ManorState): void {
    if (this.activeLedgerTab === 'fields') {
      this.ledgerBody.innerHTML = `
        <h3>The Three-Field Crop Rotation System</h3>
        <p>In medieval Europe, manors divided arable land into <strong>three open fields</strong> farmed in long strips. Instead of leaving half the land idle, farmers rotated crops across three years to keep soil fertile and produce more food.</p>
        <p>&bull; <strong>Winter Wheat:</strong> Produces the largest grain harvest for bread and feudal quotas, but heavily drains soil nitrogen (<strong>-30%</strong>).</p>
        <p>&bull; <strong>Spring Oats &amp; Legumes:</strong> Provides steady harvest while peas and beans naturally fix nitrogen back into the soil (<strong>+10%</strong>).</p>
        <p>&bull; <strong>Fallow Pasture:</strong> Resting a field lets clover grow and sheep/livestock graze, restoring <strong>+38% nitrogen</strong> and clearing soil fatigue.</p>
        <p><strong>Warning:</strong> Planting the same field for 2&ndash;3+ consecutive years without a Fallow rest causes yields to plunge steeply and turns the strips dull, brown, and wilted.</p>
      `;
    } else if (this.activeLedgerTab === 'feudal') {
      this.ledgerBody.innerHTML = `
        <h3>Manorial Economy &amp; Mutual Obligations</h3>
        <p>A medieval manor was a self-sufficient community bound by custom between the <strong>Lord/Knights</strong> and the <strong>Peasant Serfs</strong>:</p>
        <p>&bull; <strong>Feudal Quota:</strong> Every Autumn, the manor must deliver grain to support the Lord and his knights. Failing twice revokes your bailiff office.</p>
        <p>&bull; <strong>Labor Days &amp; Mill Fees:</strong> Serfs owe weekly labor on the manor's fields and pay a toll at the Lord's stone watermill. Pushing fees or labor too high drains serf loyalty.</p>
        <p>&bull; <strong>Charter Towns:</strong> If loyalty falls below <strong>36%</strong>, serfs flee down the south road to growing medieval charter towns in search of freedom, shrinking your workforce.</p>
        <p>&bull; <strong>Banquets &amp; Winter Reserves:</strong> Spend surplus grain on an Autumn <strong>Harvest Banquet</strong> to raise loyalty, and keep grain in the granary for <strong>Winter Blizzard</strong> rations.</p>
      `;
    } else {
      const items = state.chronicle
        .map(
          (c) => `
          <div class="chronicle-item">
            <strong>Year ${c.year} &bull; ${SEASON_LABELS[c.season]}:</strong> ${c.text}
          </div>
        `,
        )
        .join('');
      this.ledgerBody.innerHTML = `<h3>Estate Chronicle</h3>${items || '<p>No entries yet.</p>'}`;
    }
  }

  private renderEndModal(state: ManorState): void {
    const isVictory = state.screen === 'victory';
    this.endCard.innerHTML = `
      <div class="title-crest">${isVictory ? 'Five-Year Chronicle Complete' : 'Bailiff Office Revoked'}</div>
      <h2 class="title-h1" style="font-size:34px;margin-bottom:8px;">
        ${isVictory ? 'Oakhaven Manor Thrives!' : 'The Manor Falters'}
      </h2>
      <p class="title-sub" style="margin-bottom:12px;">
        ${
          isVictory
            ? 'Through wise three-field rotations and fair feudal stewardship, your estate weathered five turning years with full granaries and loyal hearths.'
            : state.gameOverReason
        }
      </p>
      <div class="end-stats">
        <div class="end-stat-box">
          <div class="stat-label">Final Score</div>
          <div class="stat-value">${state.score}</div>
        </div>
        <div class="end-stat-box">
          <div class="stat-label">Years Served</div>
          <div class="stat-value">${Math.max(1, state.year - (isVictory ? 1 : 0))}</div>
        </div>
        <div class="end-stat-box">
          <div class="stat-label">Serfs Remaining</div>
          <div class="stat-value">${state.serfs}</div>
        </div>
        <div class="end-stat-box">
          <div class="stat-label">Granary &amp; Loyalty</div>
          <div class="stat-value">${state.grain} bu &bull; ${state.loyalty}%</div>
        </div>
      </div>
      <div class="end-actions">
        ${isVictory ? '<button class="btn btn-forest" id="btn-endless">Continue Endless Mode</button>' : ''}
        <button class="btn btn-primary" id="btn-restart">Begin New Chronicle</button>
      </div>
    `;

    const restartBtn = this.endCard.querySelector('#btn-restart')!;
    restartBtn.addEventListener('click', () => this.callbacks.onRestart());

    const endlessBtn = this.endCard.querySelector('#btn-endless');
    if (endlessBtn) {
      endlessBtn.addEventListener('click', () => this.callbacks.onContinueEndless());
    }
  }
}
