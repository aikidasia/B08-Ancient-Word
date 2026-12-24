import EventEmitter from 'eventemitter3';
import { AMENDMENTS, CRISES, MODULE_BY_ID, MODULES } from './data';
import { AmendmentId, ModuleId, SimSnapshot } from './types';

export class SalonUI {
  private bus: EventEmitter;
  private selectedModule: ModuleId | null = null;
  private bannerTimer: number | null = null;

  private hudLayer = document.getElementById('hud-layer')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private amendmentOverlay = document.getElementById('amendment-overlay')!;
  private endgameOverlay = document.getElementById('endgame-overlay')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnCrisis = document.getElementById('btn-crisis') as HTMLButtonElement;
  private btnAmend = document.getElementById('btn-amend') as HTMLButtonElement;
  private btnAmendCancel = document.getElementById('btn-amend-cancel') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnRetry = document.getElementById('btn-retry') as HTMLButtonElement;

  private hudCrisisCount = document.getElementById('hud-crisis-count')!;
  private hudQuills = document.getElementById('hud-quills')!;

  private gaugeExec = document.getElementById('gauge-exec')!;
  private gaugeLeg = document.getElementById('gauge-leg')!;
  private gaugeJud = document.getElementById('gauge-jud')!;
  private gaugeLib = document.getElementById('gauge-lib')!;

  private valExec = document.getElementById('val-exec')!;
  private valLeg = document.getElementById('val-leg')!;
  private valJud = document.getElementById('val-jud')!;
  private valLib = document.getElementById('val-lib')!;

  private fillExec = document.getElementById('fill-exec')!;
  private fillLeg = document.getElementById('fill-leg')!;
  private fillJud = document.getElementById('fill-jud')!;
  private fillLib = document.getElementById('fill-lib')!;

  private crisisBanner = document.getElementById('crisis-banner')!;
  private crisisBannerTitle = document.getElementById('crisis-banner-title')!;
  private crisisBannerDesc = document.getElementById('crisis-banner-desc')!;

  private tooltipTitle = document.getElementById('tooltip-title')!;
  private tooltipPhilosopher = document.getElementById('tooltip-philosopher')!;
  private tooltipDesc = document.getElementById('tooltip-desc')!;

  private moduleTray = document.getElementById('module-tray')!;
  private amendmentContext = document.getElementById('amendment-context')!;
  private amendmentOptions = document.getElementById('amendment-options')!;

  private endgameSeal = document.getElementById('endgame-seal') as HTMLImageElement;
  private endgameTitle = document.getElementById('endgame-title')!;
  private endgameSubtitle = document.getElementById('endgame-subtitle')!;
  private endgameScore = document.getElementById('endgame-score')!;
  private endgamePrinciples = document.getElementById('endgame-principles')!;

  private cardEls: Map<ModuleId, HTMLElement> = new Map();
  private draggingModule: ModuleId | null = null;
  private dragGhostEl: HTMLImageElement | null = null;

  constructor(bus: EventEmitter) {
    this.bus = bus;
    this.buildModuleTray();
    this.buildAmendmentCards();
    this.bindEvents();
  }

  private buildModuleTray(): void {
    this.moduleTray.innerHTML = '';
    for (const mod of MODULES) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'mod-card';
      card.dataset.moduleId = mod.id;
      card.innerHTML = `
        <span class="mod-wired-badge hidden">Wired</span>
        <img src="${mod.spritePath}" alt="${mod.name}" draggable="false" />
        <span class="mod-card-name">${mod.shortName}</span>
        <span class="mod-card-tag">${mod.philosopher}</span>
      `;

      card.addEventListener('mouseenter', () => this.showTooltip(mod.id));
      card.addEventListener('focus', () => this.showTooltip(mod.id));

      // Pointer drag-or-tap support so both mouse drag and one-tap placement work smoothly
      card.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        this.showTooltip(mod.id);
        this.draggingModule = mod.id;
        const startX = e.clientX;
        const startY = e.clientY;
        let dragged = false;

        const onMove = (me: PointerEvent) => {
          if (!this.draggingModule) return;
          const dist = Math.hypot(me.clientX - startX, me.clientY - startY);
          if (!dragged && dist > 10) {
            dragged = true;
            this.createDragGhost(mod.spritePath, me.clientX, me.clientY);
          }
          if (dragged && this.dragGhostEl) {
            this.dragGhostEl.style.left = `${me.clientX}px`;
            this.dragGhostEl.style.top = `${me.clientY}px`;
          }
        };

        const onUp = (ue: PointerEvent) => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          const activeMod = this.draggingModule;
          this.draggingModule = null;
          this.removeDragGhost();

          if (!activeMod) return;
          if (dragged) {
            this.bus.emit('ui:dropFromTray', {
              clientX: ue.clientX,
              clientY: ue.clientY,
              moduleId: activeMod
            });
          } else {
            // Toggle selection for tap-slot placement
            const next = this.selectedModule === activeMod ? null : activeMod;
            this.setSelectedModule(next);
            this.bus.emit('ui:selectModule', next);
          }
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });

      this.moduleTray.appendChild(card);
      this.cardEls.set(mod.id, card);
    }
  }

  private createDragGhost(src: string, x: number, y: number): void {
    this.removeDragGhost();
    const img = document.createElement('img');
    img.src = src;
    img.style.position = 'fixed';
    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
    img.style.width = '64px';
    img.style.height = '64px';
    img.style.transform = 'translate(-50%, -50%)';
    img.style.pointerEvents = 'none';
    img.style.zIndex = '50';
    img.style.filter = 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))';
    document.body.appendChild(img);
    this.dragGhostEl = img;
  }

  private removeDragGhost(): void {
    if (this.dragGhostEl) {
      this.dragGhostEl.remove();
      this.dragGhostEl = null;
    }
  }

  private buildAmendmentCards(): void {
    this.amendmentOptions.innerHTML = '';
    for (const amend of AMENDMENTS) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'amend-card';
      card.innerHTML = `
        <div>
          <h4>${amend.title}</h4>
          <div class="tactic">${amend.tactic}</div>
          <p>${amend.description}</p>
        </div>
        <div class="amend-effects">${amend.effectText}</div>
      `;
      card.addEventListener('click', () => {
        this.hideAmendmentModal();
        this.bus.emit('action:applyAmendment', amend.id as AmendmentId);
      });
      this.amendmentOptions.appendChild(card);
    }
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.bus.emit('action:start');
    });

    this.btnCrisis.addEventListener('click', () => {
      this.bus.emit('action:runCrisis');
    });

    this.btnAmend.addEventListener('click', () => {
      this.showAmendmentModal(
        'Choose how to amend the constitution and restore the balance of power:'
      );
    });

    this.btnAmendCancel.addEventListener('click', () => {
      this.hideAmendmentModal();
      this.bus.emit('action:dismissAmendment');
    });

    this.btnMute.addEventListener('click', () => {
      this.bus.emit('action:toggleMute');
    });

    this.btnRetry.addEventListener('click', () => {
      this.bus.emit('action:restart');
    });

    this.bus.on('ui:hoverModule', (modId: ModuleId) => {
      this.showTooltip(modId);
    });

    this.bus.on('ui:selectModule', (modId: ModuleId | null) => {
      this.setSelectedModule(modId);
    });
  }

  public setSelectedModule(modId: ModuleId | null): void {
    this.selectedModule = modId;
    for (const [id, el] of this.cardEls) {
      el.classList.toggle('selected', id === modId);
    }
    if (modId) {
      this.showTooltip(modId);
    }
  }

  public showTooltip(modId: ModuleId): void {
    const mod = MODULE_BY_ID[modId];
    if (!mod) return;
    this.tooltipTitle.textContent = mod.name;
    this.tooltipPhilosopher.textContent = `— ${mod.philosopher}`;
    this.tooltipDesc.textContent = mod.tooltip;
  }

  public setMutedIcon(muted: boolean): void {
    this.btnMute.textContent = muted ? '🔇' : '🔊';
  }

  public showBanner(title: string, desc: string, tone: 'neutral' | 'safe' | 'danger', ms = 4200): void {
    this.crisisBannerTitle.textContent = title;
    this.crisisBannerDesc.textContent = desc;
    this.crisisBanner.classList.remove('hidden', 'safe', 'danger');
    if (tone !== 'neutral') {
      this.crisisBanner.classList.add(tone);
    }
    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
    }
    if (ms > 0) {
      this.bannerTimer = window.setTimeout(() => {
        this.crisisBanner.classList.add('hidden');
      }, ms);
    }
  }

  public hideBanner(): void {
    this.crisisBanner.classList.add('hidden');
  }

  public showAmendmentModal(contextText: string): void {
    this.amendmentContext.textContent = contextText;
    this.amendmentOverlay.classList.remove('hidden');
  }

  public hideAmendmentModal(): void {
    this.amendmentOverlay.classList.add('hidden');
  }

  public render(snap: SimSnapshot): void {
    // Screen visibility
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.hudLayer.classList.toggle('hidden', snap.screen !== 'playing');
    this.endgameOverlay.classList.toggle('hidden', snap.screen !== 'gameover');

    if (snap.screen !== 'playing') {
      this.hideAmendmentModal();
    }

    // Crisis progress & Quills
    const displayCrisis = Math.min(snap.crisisIndex + 1, CRISES.length);
    this.hudCrisisCount.textContent = `Crisis ${displayCrisis} / ${CRISES.length}`;
    this.hudQuills.textContent = `${snap.quillsRemaining}`;

    // Live Balance Gauges
    this.updateGauge(this.gaugeExec, this.valExec, this.fillExec, snap.gauges.executive, snap.gauges.executive >= 78);
    this.updateGauge(this.gaugeLeg, this.valLeg, this.fillLeg, snap.gauges.legislature, snap.gauges.legislature >= 84 || snap.gauges.legislature <= 15);
    this.updateGauge(this.gaugeJud, this.valJud, this.fillJud, snap.gauges.judiciary, snap.gauges.judiciary >= 84 || snap.gauges.judiciary <= 15);
    this.updateGauge(this.gaugeLib, this.valLib, this.fillLib, snap.gauges.liberty, snap.gauges.liberty <= 28);

    // Update placed badges on module tray
    const placedSet = new Set(Object.values(snap.slots).filter(Boolean) as ModuleId[]);
    for (const [id, el] of this.cardEls) {
      const isPlaced = placedSet.has(id);
      el.classList.toggle('placed', isPlaced);
      const badge = el.querySelector('.mod-wired-badge');
      if (badge) badge.classList.toggle('hidden', !isPlaced);
    }

    // Buttons
    const nextCrisis = CRISES[snap.crisisIndex];
    const compact = window.innerWidth <= 960;
    this.btnCrisis.textContent = nextCrisis
      ? compact
        ? `Run Crisis ${snap.crisisIndex + 1}`
        : `Run: ${nextCrisis.title.replace(/^Crisis [IV]+:\s*/, '')}`
      : 'Ratify Charter';
    this.btnAmend.textContent = compact ? 'Amend' : 'Draft Amendment';
    this.btnCrisis.disabled = snap.needsAmendment;

    const showAmendBtn = snap.quillsRemaining > 0 && (snap.needsAmendment || snap.uncheckedTyranny || snap.gauges.liberty <= 35);
    this.btnAmend.classList.toggle('hidden', !showAmendBtn);

    if (snap.screen === 'gameover') {
      this.renderEndgame(snap);
    }
  }

  private updateGauge(
    container: HTMLElement,
    valEl: HTMLElement,
    fillEl: HTMLElement,
    value: number,
    danger: boolean
  ): void {
    valEl.textContent = `${value}`;
    fillEl.style.width = `${Math.max(3, Math.min(100, value))}%`;
    container.classList.toggle('danger', danger);
  }

  private renderEndgame(snap: SimSnapshot): void {
    if (snap.outcome === 'ratified') {
      this.endgameTitle.textContent = 'Constitution Ratified!';
      this.endgameTitle.style.color = '#1f5e42';
      this.endgameSeal.style.filter = 'drop-shadow(0 4px 10px rgba(31, 94, 66, 0.5))';
    } else if (snap.outcome === 'tyranny') {
      this.endgameTitle.textContent = 'Fall to Absolute Tyranny';
      this.endgameTitle.style.color = '#9e231b';
      this.endgameSeal.style.filter = 'grayscale(0.75) drop-shadow(0 4px 10px rgba(0,0,0,0.4))';
    } else {
      this.endgameTitle.textContent = 'Constitutional Collapse';
      this.endgameTitle.style.color = '#8a321a';
      this.endgameSeal.style.filter = 'grayscale(0.85) drop-shadow(0 4px 10px rgba(0,0,0,0.4))';
    }

    this.endgameSubtitle.textContent = snap.outcomeReason;
    this.endgameScore.textContent = `Constitutional Score: ${snap.score}  •  Final Liberty: ${snap.gauges.liberty}  •  Exec: ${snap.gauges.executive}`;

    this.endgamePrinciples.innerHTML = '';
    for (const entry of snap.crisisLog) {
      const div = document.createElement('div');
      div.className = `principle-item ${entry.held ? 'held' : 'failed'}`;
      div.innerHTML = `
        <span><strong>${entry.title}</strong><br/><small>${entry.principlesTested}</small></span>
        <span>${entry.held ? '✓ Held' : '✗ Breached'}</span>
      `;
      this.endgamePrinciples.appendChild(div);
    }
  }
}
