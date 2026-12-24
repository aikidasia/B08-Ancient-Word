import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { SalonAudio } from './audio';
import { MODULE_BY_ID } from './data';
import { SalonScene } from './scenes/SalonScene';
import { ConstitutionSim } from './simulation';
import { AmendmentId, ModuleId, SlotId } from './types';
import { SalonUI } from './ui';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const bus = new EventEmitter();
  const sim = new ConstitutionSim();
  const audio = new SalonAudio();
  const ui = new SalonUI(bus);

  void audio.preload();
  ui.setMutedIcon(audio.isMuted());

  const scene = new SalonScene({ sim, bus });
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#24160e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
      width: window.innerWidth,
      height: window.innerHeight
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR'
    },
    scene: [scene]
  });

  // WebGL context loss resilience
  game.canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  const syncAll = () => {
    const snap = sim.getSnapshot();
    ui.render(snap);
    bus.emit('sim:updated', snap);
  };

  // Wire gameplay actions
  bus.on('action:start', () => {
    audio.unlockAndStartBgm();
    audio.playSfx('parchment');
    sim.reset(true);
    scene.hideWaxSeal();
    syncAll();
    ui.showBanner(
      'Executive Power Is Unchecked!',
      'Notice Executive Veto surging toward Tyranny. Wire Independent Courts, Legislature & Enlightenment checks, then run Stress Tests.',
      'danger',
      5500
    );
  });

  bus.on('action:restart', () => {
    audio.unlockAndStartBgm();
    audio.playSfx('parchment');
    sim.reset(true);
    scene.hideWaxSeal();
    ui.hideBanner();
    syncAll();
  });

  bus.on('action:placeModule', (payload: { slotId: SlotId; moduleId: ModuleId | null }) => {
    audio.unlockAndStartBgm();
    const res = sim.placeModule(payload.slotId, payload.moduleId);
    if (!res.changed) return;

    if (payload.moduleId) {
      audio.playSfx('brass_snap');
      const mod = MODULE_BY_ID[payload.moduleId];
      if (res.harmonized) {
        ui.showBanner(
          `${mod.name} Wired!`,
          `${mod.philosopher}’s principle resonates with this institutional wing.`,
          'safe',
          2400
        );
      }
    } else {
      audio.playSfx('remove');
      if (sim.uncheckedTyranny) {
        ui.showBanner(
          'Check Removed — Tyranny Risk!',
          'Removing institutional safeguards lets Executive power surge unchecked!',
          'danger',
          3200
        );
      }
    }
    syncAll();
  });

  bus.on('action:runCrisis', () => {
    audio.unlockAndStartBgm();
    const result = sim.runNextCrisis();
    if (!result) return;

    bus.emit('fx:crisis', { crisis: result.crisis, held: result.held });

    if (result.held) {
      audio.playSfx('gavel');
      ui.showBanner(result.crisis.passHeadline, result.crisis.passDesc, 'safe', 4200);
    } else {
      audio.playSfx('crisis_bell');
      const missingText =
        result.missingNames.length > 0
          ? ` Missing: ${result.missingNames.join(' & ')}.`
          : '';
      ui.showBanner(
        result.crisis.failHeadline,
        `${result.crisis.failDesc}${missingText}`,
        'danger',
        5200
      );
    }

    if (result.needsAmendment) {
      ui.showAmendmentModal(
        `${result.crisis.title} pushed the state into danger! Spend an Amendment Quill to restore balance:`
      );
    } else if (result.ended) {
      if (sim.outcome === 'ratified') {
        audio.playSfx('gavel');
        bus.emit('fx:ratified');
      } else {
        audio.playSfx('collapse');
      }
    }
    syncAll();
  });

  bus.on('action:applyAmendment', (id: AmendmentId) => {
    audio.unlockAndStartBgm();
    audio.playSfx('quill');
    const res = sim.applyAmendment(id);
    if (res.applied) {
      if (res.ended) {
        if (sim.outcome === 'ratified') {
          audio.playSfx('gavel');
          bus.emit('fx:ratified');
        } else {
          audio.playSfx('collapse');
        }
      } else {
        ui.showBanner(
          'Emergency Amendment Enacted',
          'Balance shifted! Adjust your blueprint modules before the next Stress Test.',
          'safe',
          3400
        );
      }
    }
    syncAll();
  });

  bus.on('action:dismissAmendment', () => {
    const ended = sim.dismissAmendmentAndEvaluate();
    if (ended) {
      if (sim.outcome === 'ratified') {
        audio.playSfx('gavel');
        bus.emit('fx:ratified');
      } else {
        audio.playSfx('collapse');
      }
    }
    syncAll();
  });

  bus.on('action:toggleMute', () => {
    const muted = audio.toggleMute();
    ui.setMutedIcon(muted);
  });

  // Smooth HUD gauge refresh loop
  let lastRendered = '';
  const uiTick = () => {
    const snap = sim.getSnapshot();
    const key = `${snap.screen}|${snap.gauges.executive}|${snap.gauges.legislature}|${snap.gauges.judiciary}|${snap.gauges.liberty}|${snap.crisisIndex}|${snap.quillsRemaining}|${snap.needsAmendment}|${snap.score}`;
    if (key !== lastRendered) {
      lastRendered = key;
      ui.render(snap);
    }
    requestAnimationFrame(uiTick);
  };
  requestAnimationFrame(uiTick);

  // Initial render
  syncAll();

  // Deterministic debug & playtest handle
  window.game = {
    get state() {
      const snap = sim.getSnapshot();
      const placedCount = Object.values(snap.slots).filter(Boolean).length;
      return {
        screen: snap.screen,
        score: snap.score,
        lives: snap.quillsRemaining + (snap.outcome === 'tyranny' || snap.outcome === 'collapse' ? 0 : 1),
        crisisIndex: snap.crisisIndex,
        gauges: snap.gauges,
        placedCount,
        outcome: snap.outcome,
        player: { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight / 2) }
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
        scene.stepManual(dt);
      }
      syncAll();
    },
    pause() {
      scene.setPaused(true);
    },
    resume() {
      scene.setPaused(false);
    },
    placeModule(slotId: SlotId, moduleId: ModuleId | null) {
      bus.emit('action:placeModule', { slotId, moduleId });
    },
    runCrisis() {
      bus.emit('action:runCrisis');
    },
    applyAmendment(id: AmendmentId) {
      bus.emit('action:applyAmendment', id);
    }
  };
}

void boot();
