import {
  BREAKTHROUGHS,
  PAPER_PER_TRANSLATION,
  RAGS_PER_PRESS,
  TRADITION_META,
  TRADITIONS,
} from './data';
import { HallSimulation } from './state';
import { SoundController } from './audio';
import { Tradition } from './types';

type ActiveModal =
  | { kind: 'none' }
  | { kind: 'paper_mill' }
  | { kind: 'breakthroughs' }
  | { kind: 'courtyard' }
  | { kind: 'visitor' }
  | { kind: 'debate'; tradition: Tradition }
  | { kind: 'guide' }
  | { kind: 'victory' };

export class HallUI {
  private sim: HallSimulation;
  private sfx: SoundController;

  private hudTop = document.getElementById('hud-top') as HTMLElement;
  private valPaper = document.getElementById('val-paper') as HTMLElement;
  private valRags = document.getElementById('val-rags') as HTMLElement;
  private valKnowledge = document.getElementById('val-knowledge') as HTMLElement;
  private valBreakthroughs = document.getElementById('val-breakthroughs') as HTMLElement;
  private valSeason = document.getElementById('val-season') as HTMLElement;
  private hudPaper = document.getElementById('hud-paper') as HTMLElement;
  private hudBreakthroughs = document.getElementById('hud-breakthroughs') as HTMLElement;
  private hudSeason = document.getElementById('hud-season') as HTMLElement;

  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;

  private titleOverlay = document.getElementById('title-overlay') as HTMLElement;
  private objectiveBanner = document.getElementById('objective-banner') as HTMLElement;
  private objectiveText = document.getElementById('objective-text') as HTMLElement;
  private objectiveClose = document.getElementById('objective-close') as HTMLButtonElement;

  private modalBackdrop = document.getElementById('modal-backdrop') as HTMLElement;
  private modalContent = document.getElementById('modal-content') as HTMLElement;
  private toastBar = document.getElementById('toast-bar') as HTMLElement;

  private objectiveDismissed = false;
  private activeModal: ActiveModal = { kind: 'none' };
  private toastTimer: number | null = null;

  // Courtyard mini-game animation state
  private calibRafId: number | null = null;
  private calibPos = 0.15;
  private calibDir = 1;
  private calibZoneStart = 0.38;
  private calibZoneWidth = 0.24;

  constructor(sim: HallSimulation, sfx: SoundController) {
    this.sim = sim;
    this.sfx = sfx;
    this.bindDOM();
    this.bindSimEvents();
  }

  private bindDOM(): void {
    this.btnStart.addEventListener('click', () => {
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.objectiveDismissed = false;
      this.sim.startNewRun();
      this.syncHUD();
    });

    this.btnContinue.addEventListener('click', () => {
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.objectiveDismissed = false;
      void this.sim.continueSavedRun().then(() => this.syncHUD());
    });

    this.btnMute.addEventListener('click', () => {
      this.sfx.unlockAndStartBgm();
      const muted = this.sfx.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.btnHelp.addEventListener('click', () => {
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.openModal({ kind: 'guide' });
    });

    this.hudPaper.addEventListener('click', () => {
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.openModal({ kind: 'paper_mill' });
    });

    this.hudBreakthroughs.addEventListener('click', () => {
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.openModal({ kind: 'breakthroughs' });
    });

    this.objectiveClose.addEventListener('click', () => {
      this.objectiveDismissed = true;
      this.objectiveBanner.classList.remove('visible');
    });

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop && this.activeModal.kind !== 'victory') {
        this.closeModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.activeModal.kind !== 'none' && this.activeModal.kind !== 'victory') {
        this.closeModal();
      } else if (e.key.toLowerCase() === 'm') {
        const muted = this.sfx.toggleMute();
        this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', () => {
      this.syncHUD();
      if (this.activeModal.kind === 'paper_mill' || this.activeModal.kind === 'breakthroughs') {
        this.renderModal();
      }
    });

    this.sim.on('seasonChanged', ({ message }: { message: string }) => {
      this.sfx.play('alert', { volume: 0.55 });
      this.showToast(message);
    });

    this.sim.on('alert', (msg: string) => {
      this.sfx.play('alert', { volume: 0.55 });
      this.showToast(msg);
    });

    this.sim.on('victory', () => {
      this.openModal({ kind: 'victory' });
    });
  }

  refreshContinueButton(): void {
    this.btnContinue.style.display = this.sim.canContinue() ? 'inline-flex' : 'none';
    this.btnMute.textContent = this.sfx.isMuted() ? 'Sound: Off' : 'Sound: On';
  }

  showToast(message: string): void {
    this.toastBar.textContent = message;
    this.toastBar.classList.add('show');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBar.classList.remove('show');
      this.toastTimer = null;
    }, 3200);
  }

  syncHUD(): void {
    const isPlaying = this.sim.screen === 'playing';
    const modalOpen = this.activeModal.kind !== 'none';
    this.titleOverlay.classList.toggle('hidden', this.sim.screen !== 'title');
    this.hudTop.classList.toggle('visible', this.sim.screen !== 'title' && !modalOpen);

    this.valPaper.textContent = String(this.sim.paper);
    this.valRags.textContent = String(this.sim.rags);
    this.valKnowledge.textContent = String(this.sim.knowledge);
    this.valBreakthroughs.textContent = `${this.sim.unlockedBreakthroughs.size} / ${BREAKTHROUGHS.length}`;
    this.valSeason.textContent = this.sim.getSeasonLabel();

    this.hudPaper.classList.toggle('alert', this.sim.paper <= 4);
    this.hudBreakthroughs.classList.toggle('alert', this.sim.getReadyBreakthroughs().length > 0);
    this.hudSeason.classList.toggle('season-dry', this.sim.getSeason() === 'dry');

    // Dynamic compact objective banner
    if (isPlaying && !this.objectiveDismissed && !modalOpen) {
      this.objectiveBanner.classList.add('visible');
      this.objectiveText.innerHTML = this.computeObjectiveHint();
    } else {
      this.objectiveBanner.classList.remove('visible');
    }
  }

  private computeObjectiveHint(): string {
    const ready = this.sim.getReadyBreakthroughs();
    if (ready.length > 0) {
      return `<strong>Breakthrough Ready!</strong> Click the golden <strong>Astrolabe</strong> to unlock <em>${ready[0].title}</em>.`;
    }
    for (const t of TRADITIONS) {
      if (this.sim.desks[t].debate) {
        return `<strong>Debate at ${TRADITION_META[t].deskName}:</strong> Click the golden Debate badge to mediate and restore scholar focus.`;
      }
    }
    if (this.sim.paper < PAPER_PER_TRANSLATION) {
      return `<strong>Low Paper!</strong> Click <strong>Press +${this.sim.getPaperPerPress()}</strong> at the Samarkand Paper Mill or gather cotton rags.`;
    }
    if (this.sim.activeVisitor) {
      return `<strong>Visiting Scholar Arrived!</strong> Click the golden <strong>Visiting Scholar</strong> badge above the Astrolabe to verify findings.`;
    }
    if (this.sim.totalCompleted === 0) {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const verb = coarse ? 'Tap or drag' : 'Drag or click';
      return `<strong>Step 1:</strong> ${verb} a parchment scroll from the Entrance Archive to its matching colored Translation Desk.`;
    }
    if (this.sim.unlockedBreakthroughs.size === 0) {
      return `<strong>Step 2:</strong> Complete 2 cross-regional translations (e.g. Indian + Arab) to unlock your first scientific Breakthrough at the Astrolabe.`;
    }
    if (this.sim.getSeason() === 'dry') {
      return `<strong>Dry Season:</strong> Cotton rags are scarce! Open the <strong>Paper Mill</strong> to gather rags or sign Trade Pacts.`;
    }
    return `<strong>Goal:</strong> Unlock all ${BREAKTHROUGHS.length} Golden Age Breakthroughs (${this.sim.unlockedBreakthroughs.size}/${BREAKTHROUGHS.length}) and keep scholars rested.`;
  }

  openPaperMill(): void {
    this.openModal({ kind: 'paper_mill' });
  }

  openBreakthroughs(): void {
    this.openModal({ kind: 'breakthroughs' });
  }

  openCourtyard(): void {
    if (this.sim.courtyardCooldown > 0) {
      this.showToast(`Courtyard instruments cooling (${Math.ceil(this.sim.courtyardCooldown)}s).`);
      return;
    }
    this.openModal({ kind: 'courtyard' });
  }

  openVisitor(): void {
    if (!this.sim.activeVisitor) return;
    this.openModal({ kind: 'visitor' });
  }

  openDebate(tradition: Tradition): void {
    if (!this.sim.desks[tradition].debate) return;
    this.openModal({ kind: 'debate', tradition });
  }

  private openModal(modal: ActiveModal): void {
    this.stopCalibLoop();
    this.activeModal = modal;
    this.sim.paused = modal.kind !== 'none';
    this.modalBackdrop.classList.add('visible');
    this.syncHUD();
    this.renderModal();
  }

  closeModal(): void {
    this.stopCalibLoop();
    this.activeModal = { kind: 'none' };
    this.sim.paused = false;
    this.modalBackdrop.classList.remove('visible');
    this.syncHUD();
  }

  private stopCalibLoop(): void {
    if (this.calibRafId !== null) {
      cancelAnimationFrame(this.calibRafId);
      this.calibRafId = null;
    }
  }

  private renderModal(): void {
    const m = this.activeModal;
    if (m.kind === 'none') return;

    if (m.kind === 'paper_mill') {
      const nextPact = this.sim.getNextPactCost();
      const isDry = this.sim.getSeason() === 'dry';
      const ragCost = isDry ? 30 : 20;
      const gatherReady = this.sim.ragGatherCooldown <= 0;

      this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Samarkand Paper Mill</h2>
          <button class="modal-close" id="m-close" type="button">×</button>
        </div>
        <p class="box-desc">
          Samarkand rag-paper technology scaled book production across Abbasid Baghdad.
          Each manuscript translation consumes <strong>${PAPER_PER_TRANSLATION} Paper</strong>.
          ${isDry ? '<strong style="color:#ffb74d;">Dry Season active: cotton rags are scarce!</strong>' : ''}
        </p>
        <div class="codex-strip">
          <div class="codex-chip" style="background:rgba(247,238,214,0.14);">Paper Stock: <strong>${this.sim.paper}</strong></div>
          <div class="codex-chip" style="background:rgba(247,238,214,0.14);">Cotton Rags: <strong>${this.sim.rags}</strong></div>
          <div class="codex-chip" style="background:rgba(29,138,138,0.28);">Trade Pacts: <strong>${this.sim.tradePacts} / 3</strong></div>
        </div>
        <div class="grid-2">
          <div class="parchment-box">
            <div class="box-title">Press Samarkand Paper</div>
            <p class="box-desc">Convert ${RAGS_PER_PRESS} Cotton Rags into <strong>+${this.sim.getPaperPerPress()} Paper sheets</strong>.</p>
            <button class="action-btn" id="btn-mill-press" type="button" ${this.sim.rags < RAGS_PER_PRESS ? 'disabled' : ''}>
              Press Paper (+${this.sim.getPaperPerPress()})
            </button>
          </div>
          <div class="parchment-box">
            <div class="box-title">Scramble for Cotton Rags</div>
            <p class="box-desc">Send apprentices to gather linen & cotton scraps (${isDry ? '+2 during Dry Season' : '+3 rags'}).</p>
            <button class="action-btn" id="btn-mill-gather" type="button" ${gatherReady ? '' : 'disabled'}>
              ${gatherReady ? 'Gather Cotton Rags' : `Scouting (${Math.ceil(this.sim.ragGatherCooldown)}s)`}
            </button>
          </div>
          <div class="parchment-box">
            <div class="box-title">Bazaar Rag Exchange</div>
            <p class="box-desc">Trade <strong>${ragCost} Knowledge</strong> for an urgent bundle of <strong>+4 Cotton Rags</strong>.</p>
            <button class="action-btn" id="btn-mill-buy" type="button" ${this.sim.knowledge < ragCost ? 'disabled' : ''}>
              Buy 4 Rags (${ragCost} KP)
            </button>
          </div>
          <div class="parchment-box ${nextPact !== null && this.sim.knowledge >= nextPact ? 'ready' : ''}">
            <div class="box-title">Paper-Maker Trade Pact</div>
            <p class="box-desc">Steady deliveries of <strong>+3 Paper</strong> every 9s — even during Dry Seasons!</p>
            <button class="action-btn" id="btn-mill-pact" type="button" ${nextPact === null || this.sim.knowledge < nextPact ? 'disabled' : ''}>
              ${nextPact === null ? 'All 3 Pacts Active' : `Sign Pact (${nextPact} KP)`}
            </button>
          </div>
        </div>
      `;

      this.bindClose();
      document.getElementById('btn-mill-press')?.addEventListener('click', () => {
        this.sim.pressPaper();
        this.renderModal();
      });
      document.getElementById('btn-mill-gather')?.addEventListener('click', () => {
        const res = this.sim.gatherCottonRags();
        if (res.ok) {
          this.sfx.play('parchment');
          this.showToast(`Gathered +${res.gained} Cotton Rags!`);
        }
        this.renderModal();
      });
      document.getElementById('btn-mill-buy')?.addEventListener('click', () => {
        const res = this.sim.buyCottonRags();
        if (res.ok) {
          this.sfx.play('parchment');
          this.showToast('Purchased +4 Cotton Rags from the bazaar!');
        }
        this.renderModal();
      });
      document.getElementById('btn-mill-pact')?.addEventListener('click', () => {
        const res = this.sim.signTradePact();
        if (res.ok) {
          this.sfx.play('complete');
          this.showToast('Trade Pact signed! Steady Samarkand paper deliveries unlocked.');
        }
        this.renderModal();
      });
      return;
    }

    if (m.kind === 'breakthroughs') {
      const codexChips = TRADITIONS.map((t) => {
        const meta = TRADITION_META[t];
        return `<div class="codex-chip trad-${t}">${meta.label} Codices: ${this.sim.codices[t]}</div>`;
      }).join('');

      const cards = BREAKTHROUGHS.map((b) => {
        const unlocked = this.sim.unlockedBreakthroughs.has(b.id);
        const [t1, t2] = b.traditions;
        const canUnlock = !unlocked && this.sim.codices[t1] >= 1 && this.sim.codices[t2] >= 1;
        return `
          <div class="parchment-box ${unlocked ? 'unlocked' : canUnlock ? 'ready' : ''}">
            <div class="box-title">
              <span>${b.title}</span>
              ${unlocked ? '<span style="color:#70f0ce;font-size:13px;">Unlocked ✓</span>' : ''}
            </div>
            <div class="tag-row">
              <span class="trad-tag trad-${t1}">1 ${TRADITION_META[t1].label}</span>
              <span class="trad-tag trad-${t2}">1 ${TRADITION_META[t2].label}</span>
            </div>
            <p class="box-desc">${b.eraNote} <em>${b.networkImpact}</em></p>
            <p class="box-desc" style="color:#ffe08a;font-size:13px;">Bonus: ${b.bonusLabel}</p>
            ${
              unlocked
                ? ''
                : `<button class="action-btn btn-unlock-bt" data-bt="${b.id}" type="button" ${canUnlock ? '' : 'disabled'}>
                    ${canUnlock ? 'Combine Texts & Unlock!' : 'Translate Required Codices'}
                  </button>`
            }
          </div>
        `;
      }).join('');

      this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Grand Hall Breakthroughs (${this.sim.unlockedBreakthroughs.size} / ${BREAKTHROUGHS.length})</h2>
          <button class="modal-close" id="m-close" type="button">×</button>
        </div>
        <div class="codex-strip">${codexChips}</div>
        <div class="grid-2">${cards}</div>
      `;
      this.bindClose();
      this.modalContent.querySelectorAll('.btn-unlock-bt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = (btn as HTMLElement).dataset.bt;
          if (!id) return;
          const res = this.sim.unlockBreakthrough(id);
          if (res.ok && res.def) {
            this.showToast(`Breakthrough Unlocked: ${res.def.title}!`);
            if (this.sim.screen !== 'victory') {
              this.renderModal();
            }
          }
        });
      });
      return;
    }

    if (m.kind === 'courtyard') {
      const exp = this.sim.getCurrentExperiment();
      this.calibPos = 0.1;
      this.calibDir = 1;
      this.calibZoneStart = 0.34 + Math.random() * 0.14;
      this.calibZoneWidth = 0.24;

      this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>${exp.discipline}</h2>
          <button class="modal-close" id="m-close" type="button">×</button>
        </div>
        <div class="parchment-box">
          <div class="box-title">${exp.title}</div>
          <p class="box-desc">${exp.instruction}</p>
          <div class="calib-track">
            <div class="calib-zone" style="left:${this.calibZoneStart * 100}%;width:${this.calibZoneWidth * 100}%;"></div>
            <div class="calib-marker" id="calib-marker" style="left:10%;"></div>
          </div>
          <p class="box-desc" style="color:#ffe08a;">Reward: ${exp.rewardText}</p>
          <button class="action-btn" id="btn-calib-stop" type="button">Verify Measurement!</button>
        </div>
      `;
      this.bindClose();

      const markerEl = document.getElementById('calib-marker');
      let lastTs = performance.now();
      const tick = (now: number) => {
        const dt = Math.min((now - lastTs) / 1000, 0.05);
        lastTs = now;
        this.calibPos += this.calibDir * dt * 1.15;
        if (this.calibPos >= 0.96) {
          this.calibPos = 0.96;
          this.calibDir = -1;
        } else if (this.calibPos <= 0.04) {
          this.calibPos = 0.04;
          this.calibDir = 1;
        }
        if (markerEl) {
          markerEl.style.left = `${this.calibPos * 100}%`;
        }
        this.calibRafId = requestAnimationFrame(tick);
      };
      this.calibRafId = requestAnimationFrame(tick);

      document.getElementById('btn-calib-stop')?.addEventListener('click', () => {
        this.stopCalibLoop();
        const hit =
          this.calibPos >= this.calibZoneStart &&
          this.calibPos <= this.calibZoneStart + this.calibZoneWidth;
        const res = this.sim.completeCourtyardExperiment(hit);
        this.sfx.play(hit ? 'complete' : 'alert');
        this.showToast(
          hit
            ? `Experiment Verified! +${res.knowledgeGained} Knowledge & 20s Inspired Speed Boost!`
            : `Partial reading — earned +${res.knowledgeGained} Knowledge. Try calibrating closer to center!`
        );
        this.closeModal();
      });
      return;
    }

    if (m.kind === 'visitor' && this.sim.activeVisitor) {
      const q = this.sim.activeVisitor;
      const choicesHtml = q.choices
        .map((c, idx) => `<button class="choice-btn" data-idx="${idx}" type="button">${c}</button>`)
        .join('');

      this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>${q.visitorOrigin}</h2>
          <button class="modal-close" id="m-close" type="button">×</button>
        </div>
        <p class="box-desc" style="font-size:16px;color:#ffe08a;">${q.question}</p>
        <div>${choicesHtml}</div>
      `;
      this.bindClose();
      this.modalContent.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number((btn as HTMLElement).dataset.idx);
          const res = this.sim.answerVisitor(idx);
          this.sfx.play(res.correct ? 'breakthrough' : 'parchment');
          this.showToast(
            `${res.correct ? 'Verified!' : 'Good discussion!'} +${res.knowledgeGained} KP, +${res.paperGained} Paper — ${res.insight}`
          );
          this.closeModal();
        });
      });
      return;
    }

    if (m.kind === 'debate') {
      const desk = this.sim.desks[m.tradition];
      const prompt = desk.debate;
      if (!prompt) {
        this.closeModal();
        return;
      }
      this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Scholarly Debate • ${TRADITION_META[m.tradition].deskName}</h2>
          <button class="modal-close" id="m-close" type="button">×</button>
        </div>
        <p class="box-desc" style="font-size:16px;color:#ffe08a;">${prompt.question}</p>
        <button class="choice-btn" data-opt="0" type="button">${prompt.options[0]}</button>
        <button class="choice-btn" data-opt="1" type="button">${prompt.options[1]}</button>
      `;
      this.bindClose();
      this.modalContent.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number((btn as HTMLElement).dataset.opt);
          const res = this.sim.resolveDebate(m.tradition, idx);
          this.showToast(`${res.best ? 'Wise mediation!' : 'Debate settled.'} +${res.bonusKnowledge} KP — ${res.explanation}`);
          this.closeModal();
        });
      });
      return;
    }

    if (m.kind === 'guide') {
      this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Curator's Guide to Bayt al-Hikma</h2>
          <button class="modal-close" id="m-close" type="button">×</button>
        </div>
        <div class="grid-2">
          <div class="parchment-box">
            <div class="box-title">1. Route Manuscripts</div>
            <p class="box-desc">Drag or tap incoming Greek, Indian, Persian, and Arab scrolls onto their matching color-coded arches.</p>
          </div>
          <div class="parchment-box">
            <div class="box-title">2. Fatigue & Debates</div>
            <p class="box-desc">Low stamina causes smudged copies. Click <strong>Rest</strong> to recover focus, and click <strong>Debate!</strong> badges to mediate word meanings.</p>
          </div>
          <div class="parchment-box">
            <div class="box-title">3. Samarkand Paper Mill</div>
            <p class="box-desc">Translations use 2 Paper. Press cotton rags, gather extra rags during Dry Seasons, and sign <strong>Trade Pacts</strong> for steady supply.</p>
          </div>
          <div class="parchment-box">
            <div class="box-title">4. Breakthroughs & Courtyard</div>
            <p class="box-desc">Combine cross-regional codices at the golden <strong>Astrolabe</strong>, test theories in the Courtyard Workshop, and debate Visiting Scholars.</p>
          </div>
        </div>
      `;
      this.bindClose();
      return;
    }

    if (m.kind === 'victory') {
      this.modalContent.innerHTML = `
        <div style="text-align:center;">
          <div class="title-emblem">Abbasid & Andalusian Networks Illuminated</div>
          <h2 style="font-size:30px;color:#ffe08a;margin:8px 0;">Grand Legacy Achieved!</h2>
          <p class="box-desc" style="max-width:480px;margin:0 auto 16px;">
            Under your guidance, the House of Wisdom united Greek, Indian, Persian, and Arab scholarship —
            unlocking all ${BREAKTHROUGHS.length} Golden Age scientific breakthroughs by Day ${this.sim.day}.
          </p>
          <div class="codex-strip" style="justify-content:center;">
            <div class="codex-chip" style="background:rgba(230,184,92,0.2);">Score: <strong>${this.sim.score}</strong></div>
            <div class="codex-chip" style="background:rgba(29,138,138,0.25);">Best Score: <strong>${this.sim.highScore}</strong></div>
            <div class="codex-chip" style="background:rgba(247,238,214,0.14);">Translations: <strong>${this.sim.totalCompleted}</strong></div>
          </div>
          <div class="cta-row" style="margin-top:16px;">
            <button class="primary-cta" id="btn-vic-replay" type="button">New Archive</button>
            <button class="secondary-cta" id="btn-vic-endless" type="button">Continue Endless Mode</button>
          </div>
        </div>
      `;
      document.getElementById('btn-vic-replay')?.addEventListener('click', () => {
        this.sfx.play('click');
        this.closeModal();
        this.sim.startNewRun();
        this.syncHUD();
      });
      document.getElementById('btn-vic-endless')?.addEventListener('click', () => {
        this.sfx.play('click');
        this.sim.continueEndless();
        this.closeModal();
      });
    }
  }

  private bindClose(): void {
    document.getElementById('m-close')?.addEventListener('click', () => {
      this.sfx.play('click');
      this.closeModal();
    });
  }
}
