import { formatLatitude } from './mapData';
import type { VoyageAudio } from './audioManager';
import type { VoyageScene } from './scenes/VoyageScene';
import type { HudSnapshot, PortDef } from './types';

export class UIController {
  private scene: VoyageScene;
  private audio: VoyageAudio;

  // Overlays
  private titleOverlay = document.getElementById('title-overlay')!;
  private hudOverlay = document.getElementById('hud-overlay')!;
  private astroOverlay = document.getElementById('astrolabe-overlay')!;
  private portOverlay = document.getElementById('port-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;

  // Title controls
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private bestRecordBadge = document.getElementById('best-record-badge')!;

  // HUD meters & readouts
  private chipWater = document.getElementById('chip-water')!;
  private chipCitrus = document.getElementById('chip-citrus')!;
  private chipMorale = document.getElementById('chip-morale')!;
  private chipHull = document.getElementById('chip-hull')!;
  private barWater = document.getElementById('bar-water')!;
  private barCitrus = document.getElementById('bar-citrus')!;
  private barMorale = document.getElementById('bar-morale')!;
  private barHull = document.getElementById('bar-hull')!;
  private valWater = document.getElementById('val-water')!;
  private valCitrus = document.getElementById('val-citrus')!;
  private valMorale = document.getElementById('val-morale')!;
  private valHull = document.getElementById('val-hull')!;
  private valGold = document.getElementById('val-gold')!;
  private valDay = document.getElementById('val-day')!;
  private pillLat = document.getElementById('pill-lat')!;
  private valLat = document.getElementById('val-lat')!;
  private valZone = document.getElementById('val-zone')!;
  private valSpeed = document.getElementById('val-speed')!;
  private valTrim = document.getElementById('val-trim')!;
  private hudToast = document.getElementById('hud-toast')!;

  // HUD action buttons
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnPort = document.getElementById('btn-port') as HTMLButtonElement;
  private btnStbd = document.getElementById('btn-stbd') as HTMLButtonElement;
  private btnTrimIn = document.getElementById('btn-trim-in') as HTMLButtonElement;
  private btnTrimOut = document.getElementById('btn-trim-out') as HTMLButtonElement;
  private btnAstrolabe = document.getElementById('btn-astrolabe') as HTMLButtonElement;
  private btnEmergency = document.getElementById('btn-emergency') as HTMLButtonElement;
  private btnDock = document.getElementById('btn-dock') as HTMLButtonElement;

  // Astrolabe modal elements
  private astroHorizon = document.getElementById('astro-horizon')!;
  private astroTarget = document.getElementById('astro-target')!;
  private astroAlidade = document.getElementById('astro-alidade')!;
  private astroSlider = document.getElementById('astro-slider') as HTMLInputElement;
  private btnAstroLock = document.getElementById('btn-astro-lock') as HTMLButtonElement;
  private btnAstroCancel = document.getElementById('btn-astro-cancel') as HTMLButtonElement;

  // Port modal elements
  private portName = document.getElementById('port-name')!;
  private portDesc = document.getElementById('port-desc')!;
  private portGold = document.getElementById('port-gold')!;
  private btnBuyWater = document.getElementById('btn-buy-water') as HTMLButtonElement;
  private btnBuyCitrus = document.getElementById('btn-buy-citrus') as HTMLButtonElement;
  private btnBuyHull = document.getElementById('btn-buy-hull') as HTMLButtonElement;
  private btnPortLeave = document.getElementById('btn-port-leave') as HTMLButtonElement;

  // End modal elements
  private endTag = document.getElementById('end-tag')!;
  private endTitle = document.getElementById('end-title')!;
  private endReason = document.getElementById('end-reason')!;
  private endStats = document.getElementById('end-stats')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  // Astrolabe mini-mechanic state
  private astroOpen = false;
  private astroRafId = 0;
  private astroBaseTargetDeg = -28;
  private astroAlidadeDeg = 0;
  private astroRollPhase = 0;
  private astroKeys = { up: false, down: false };

  private portOpen = false;
  private toastTimeout: number | null = null;
  private sceneReady = false;

  constructor(scene: VoyageScene, audio: VoyageAudio) {
    this.scene = scene;
    this.audio = audio;
    this.bindEvents();
  }

  public setSceneReady(bestScore: number, bestDays: number | null): void {
    this.sceneReady = true;
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Set Sail';
    this.updateBestBadge(bestScore, bestDays);
  }

  private updateBestBadge(bestScore: number, bestDays: number | null): void {
    if (bestScore > 0) {
      const daysTxt = bestDays !== null ? ` · Fastest: ${bestDays} Days` : '';
      this.bestRecordBadge.textContent = `Best Voyage Score: ${bestScore}${daysTxt}`;
      this.bestRecordBadge.classList.remove('hidden');
    } else {
      this.bestRecordBadge.classList.add('hidden');
    }
  }

  private bindEvents(): void {
    // Start CTA (click or tap)
    this.btnStart.addEventListener('click', () => {
      if (!this.sceneReady) return;
      this.handleStartVoyage();
    });

    // Restart CTA
    this.btnRestart.addEventListener('click', () => {
      this.audio.playSfx('uiClick');
      this.handleStartVoyage();
    });

    // Mute toggle
    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    // Holdable helm & sail buttons (pointer + touch safe)
    this.bindHoldButton(this.btnPort, 'left');
    this.bindHoldButton(this.btnStbd, 'right');
    this.bindHoldButton(this.btnTrimIn, 'trimIn');
    this.bindHoldButton(this.btnTrimOut, 'trimOut');

    // HUD Astrolabe button
    this.btnAstrolabe.addEventListener('click', () => {
      if (this.scene.screen === 'playing' && !this.astroOpen && !this.portOpen) {
        this.openAstrolabe();
      }
    });

    // Emergency Gold Ration button
    this.btnEmergency.addEventListener('click', () => {
      if (this.scene.screen === 'playing') {
        if (!this.scene.spendEmergencyGold()) {
          this.showToast('Need 25 Gold Ducats for emergency rations!');
        }
      }
    });

    // Dock button
    this.btnDock.addEventListener('click', () => {
      const snap = this.scene.getHudSnapshot();
      if (snap.nearbyPort && !this.portOpen && !this.astroOpen) {
        this.openPort(snap.nearbyPort);
      }
    });

    // Astrolabe modal interactions
    this.astroSlider.addEventListener('input', () => {
      this.astroAlidadeDeg = parseFloat(this.astroSlider.value);
    });
    this.btnAstroLock.addEventListener('click', () => this.lockAstrolabe());
    this.btnAstroCancel.addEventListener('click', () => this.closeAstrolabe());

    // Port modal interactions
    this.btnBuyWater.addEventListener('click', () => {
      if (this.scene.buyPortSupply('water')) this.refreshPortModal();
    });
    this.btnBuyCitrus.addEventListener('click', () => {
      if (this.scene.buyPortSupply('citrus')) this.refreshPortModal();
    });
    this.btnBuyHull.addEventListener('click', () => {
      if (this.scene.buyPortSupply('hull')) this.refreshPortModal();
    });
    this.btnPortLeave.addEventListener('click', () => this.closePort());

    // Keyboard shortcuts for Title, End, and Astrolabe modal
    window.addEventListener('keydown', (e) => {
      if (this.astroOpen) {
        if (e.code === 'KeyW' || e.code === 'ArrowUp' || e.code === 'KeyA' || e.code === 'ArrowLeft') {
          this.astroKeys.up = true;
        }
        if (e.code === 'KeyS' || e.code === 'ArrowDown' || e.code === 'KeyD' || e.code === 'ArrowRight') {
          this.astroKeys.down = true;
        }
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          this.lockAstrolabe();
        }
        if (e.code === 'Escape') {
          this.closeAstrolabe();
        }
        return;
      }

      if (this.portOpen) {
        if (e.code === 'Escape' || e.code === 'KeyE') {
          this.closePort();
        }
        return;
      }

      if (this.scene.screen === 'title' && this.sceneReady && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.handleStartVoyage();
      } else if ((this.scene.screen === 'gameover' || this.scene.screen === 'victory') && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.handleStartVoyage();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'KeyW' || e.code === 'ArrowUp' || e.code === 'KeyA' || e.code === 'ArrowLeft') {
        this.astroKeys.up = false;
      }
      if (e.code === 'KeyS' || e.code === 'ArrowDown' || e.code === 'KeyD' || e.code === 'ArrowRight') {
        this.astroKeys.down = false;
      }
    });
  }

  private bindHoldButton(btn: HTMLButtonElement, key: 'left' | 'right' | 'trimIn' | 'trimOut'): void {
    const down = (e: Event) => {
      e.preventDefault();
      this.scene.inputHold[key] = true;
      btn.classList.add('pressed');
    };
    const up = () => {
      this.scene.inputHold[key] = false;
      btn.classList.remove('pressed');
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  }

  public handleStartVoyage(): void {
    void this.audio.unlockAndStartBgm();
    this.audio.playSfx('uiClick');
    this.titleOverlay.classList.add('hidden');
    this.endOverlay.classList.add('hidden');
    this.astroOverlay.classList.add('hidden');
    this.portOverlay.classList.add('hidden');
    this.hudOverlay.classList.remove('hidden');
    this.astroOpen = false;
    this.portOpen = false;
    this.scene.startVoyage();
  }

  public updateHud(snap: HudSnapshot): void {
    this.barWater.style.width = `${snap.water}%`;
    this.barCitrus.style.width = `${snap.citrus}%`;
    this.barMorale.style.width = `${snap.morale}%`;
    this.barHull.style.width = `${snap.hull}%`;

    this.valWater.textContent = String(snap.water);
    this.valCitrus.textContent = String(snap.citrus);
    this.valMorale.textContent = String(snap.morale);
    this.valHull.textContent = String(snap.hull);
    this.valGold.textContent = String(snap.gold);
    this.valDay.textContent = String(snap.day);

    this.chipWater.classList.toggle('danger', snap.water < 25);
    this.chipCitrus.classList.toggle('danger', snap.citrus < 25);
    this.chipMorale.classList.toggle('danger', snap.morale < 25);
    this.chipHull.classList.toggle('danger', snap.hull < 35);

    if (snap.latitudeLocked) {
      this.valLat.textContent = formatLatitude(snap.latitudeDeg);
      this.pillLat.classList.add('locked');
      this.pillLat.classList.remove('uncertain');
      this.btnAstrolabe.classList.remove('pulse');
    } else {
      const approx = Math.round(snap.latitudeDeg / 5) * 5;
      this.valLat.textContent = `~${Math.abs(approx)}°${approx >= 0 ? 'N' : 'S'}?`;
      this.pillLat.classList.add('uncertain');
      this.pillLat.classList.remove('locked');
      this.btnAstrolabe.classList.add('pulse');
    }

    this.valZone.textContent = snap.zoneName;
    this.valSpeed.textContent = `${snap.speedKnots.toFixed(1)} kt`;
    this.valTrim.textContent = snap.sailEfficiency;
    this.valTrim.className = 'gauge-badge';
    if (snap.sailEfficiency === 'Tacking') this.valTrim.classList.add('warn');
    if (snap.sailEfficiency === 'Luffing' || snap.sailEfficiency === 'Doldrums') this.valTrim.classList.add('bad');

    // Emergency ration highlight
    const needsRation = (snap.morale < 45 || snap.citrus < 35) && snap.gold >= 25;
    this.btnEmergency.classList.toggle('urgent', needsRation);
    this.btnEmergency.disabled = snap.gold < 25;

    // Dock button visibility
    if (snap.nearbyPort) {
      this.btnDock.classList.remove('hidden');
      this.btnDock.textContent = `⚓ Dock: ${snap.nearbyPort.name.split(',')[0]}`;
    } else {
      this.btnDock.classList.add('hidden');
    }
  }

  public showToast(msg: string): void {
    this.hudToast.textContent = msg;
    this.hudToast.classList.remove('hidden');
    if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
    this.toastTimeout = window.setTimeout(() => {
      this.hudToast.classList.add('hidden');
    }, 3600);
  }

  public openAstrolabe(): void {
    if (this.astroOpen || this.portOpen || this.scene.screen !== 'playing') return;
    this.astroOpen = true;
    this.scene.setModalPaused(true);
    this.audio.playSfx('astrolabeChime');

    // Hide HUD & toast while modal is active to avoid occluded controls
    this.hudOverlay.classList.add('hidden');
    this.hudToast.classList.add('hidden');

    // Target sun/star altitude angle derived from current latitude (-58° .. +45°)
    const snap = this.scene.getHudSnapshot();
    this.astroBaseTargetDeg = Math.max(-56, Math.min(48, -snap.latitudeDeg * 1.15 - 8));
    this.astroAlidadeDeg = this.astroBaseTargetDeg > 0 ? -38 : 38;
    this.astroSlider.value = String(Math.round(this.astroAlidadeDeg));
    this.astroRollPhase = 0;

    this.astroOverlay.classList.remove('hidden');
    this.tickAstrolabe();
  }

  private tickAstrolabe = (): void => {
    if (!this.astroOpen) return;
    this.astroRollPhase += 0.032;

    if (this.astroKeys.up) this.astroAlidadeDeg = Math.max(-70, this.astroAlidadeDeg - 1.6);
    if (this.astroKeys.down) this.astroAlidadeDeg = Math.min(70, this.astroAlidadeDeg + 1.6);
    this.astroSlider.value = String(this.astroAlidadeDeg.toFixed(1));

    // Gentle caravel deck roll affects the horizon & apparent sunbeam angle
    const rollDeg = Math.sin(this.astroRollPhase) * 9.5;
    const apparentTargetDeg = this.astroBaseTargetDeg + rollDeg * 0.65;

    this.astroHorizon.style.transform = `rotate(${rollDeg.toFixed(2)}deg)`;
    this.astroTarget.style.transform = `rotate(${apparentTargetDeg.toFixed(2)}deg)`;
    this.astroAlidade.style.transform = `rotate(${this.astroAlidadeDeg.toFixed(2)}deg)`;

    this.astroRafId = window.requestAnimationFrame(this.tickAstrolabe);
  };

  private lockAstrolabe(): void {
    if (!this.astroOpen) return;
    const rollDeg = Math.sin(this.astroRollPhase) * 9.5;
    const apparentTargetDeg = this.astroBaseTargetDeg + rollDeg * 0.65;
    const diff = Math.abs(this.astroAlidadeDeg - apparentTargetDeg);
    const accuracy = Math.max(0, 1 - diff / 26);

    const res = this.scene.applyAstrolabeSighting(accuracy);
    this.closeAstrolabe();
    const label = res.perfect ? 'Exact Latitude Locked!' : 'Latitude Sighted!';
    this.showToast(`${label} ${formatLatitude(res.latDeg)} — Hidden reefs revealed!`);
  }

  private closeAstrolabe(): void {
    this.astroOpen = false;
    window.cancelAnimationFrame(this.astroRafId);
    this.astroKeys.up = false;
    this.astroKeys.down = false;
    this.astroOverlay.classList.add('hidden');
    if (this.scene.screen === 'playing') {
      this.hudOverlay.classList.remove('hidden');
    }
    this.scene.setModalPaused(false);
  }

  public openPort(port: PortDef): void {
    if (this.portOpen || this.astroOpen || this.scene.screen !== 'playing') return;
    this.portOpen = true;
    this.scene.setModalPaused(true);
    this.audio.playSfx('uiClick');
    this.hudOverlay.classList.add('hidden');
    this.hudToast.classList.add('hidden');
    this.portName.textContent = port.name;
    this.portDesc.textContent = port.desc;
    this.refreshPortModal();
    this.portOverlay.classList.remove('hidden');
  }

  private refreshPortModal(): void {
    const snap = this.scene.getHudSnapshot();
    this.portGold.textContent = String(snap.gold);
    this.btnBuyWater.disabled = snap.gold < 20 || snap.water >= 100;
    this.btnBuyCitrus.disabled = snap.gold < 25 || (snap.citrus >= 100 && snap.morale >= 100);
    this.btnBuyHull.disabled = snap.gold < 30 || snap.hull >= 100;
  }

  private closePort(): void {
    this.portOpen = false;
    this.portOverlay.classList.add('hidden');
    if (this.scene.screen === 'playing') {
      this.hudOverlay.classList.remove('hidden');
    }
    this.scene.setModalPaused(false);
    this.audio.playSfx('uiClick');
  }

  public showEndScreen(victory: boolean, snap: HudSnapshot): void {
    this.astroOpen = false;
    this.portOpen = false;
    window.cancelAnimationFrame(this.astroRafId);
    this.astroOverlay.classList.add('hidden');
    this.portOverlay.classList.add('hidden');
    this.hudOverlay.classList.add('hidden');

    this.endTag.textContent = victory ? 'VOYAGE TRIUMPH · 1488' : 'VOYAGE LOST AT SEA';
    this.endTitle.textContent = victory ? 'Cape of Good Hope Rounded!' : 'Expedition Failed';
    this.endReason.textContent = snap.endReason;

    this.endStats.innerHTML = `
      <div class="end-stat-box"><span class="k">Voyage Days</span><span class="v">${snap.day} Days</span></div>
      <div class="end-stat-box"><span class="k">Final Score</span><span class="v">${snap.score}</span></div>
      <div class="end-stat-box"><span class="k">Astrolabe Sightings</span><span class="v">${snap.sightingsCount}</span></div>
      <div class="end-stat-box"><span class="k">Best Score</span><span class="v">${snap.bestScore}</span></div>
    `;

    this.endOverlay.classList.remove('hidden');
  }
}
