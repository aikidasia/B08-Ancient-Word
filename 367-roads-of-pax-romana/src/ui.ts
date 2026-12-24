import { AudioController } from './audio';
import { EmpireSimulation } from './simulation';
import { ToolType } from './types';

const TOOL_GUIDANCE: Record<ToolType, string> = {
  road: 'Pave Road (12d): Click or drag on land to link cities to Roma for fast trade & rich customs.',
  aqueduct: 'Aqueduct (18d): Route downhill from mountain springs (elev 4–5) to cities. Arches span valleys; uphill stalls!',
  repair: 'Repair (10d): Click or drag over cracked roads or quake-shattered aqueducts to restore flow.',
  grain: 'Rush Grain (30d): Click a hungry or rioting city to dispatch an express grain cart from Roma.',
  guards: 'Aux. Guards (35d): Click a troubled or rioting city to march an auxiliary cohort and restore order.',
};

export class UIOverlay {
  private sim: EmpireSimulation;
  private audio: AudioController;

  private topHud: HTMLElement;
  private bottomHud: HTMLElement;
  private titleModal: HTMLElement;
  private gameoverModal: HTMLElement;
  private alertBanner: HTMLElement;
  private guidanceStrip: HTMLElement;

  private hudDenarii: HTMLElement;
  private hudPax: HTMLElement;
  private barPax: HTMLElement;
  private hudStability: HTMLElement;
  private barStability: HTMLElement;
  private hudCities: HTMLElement;
  private hudYear: HTMLElement;

  private btnSurvey: HTMLButtonElement;
  private btnPause: HTMLButtonElement;
  private btnMute: HTMLButtonElement;
  private toolButtons: NodeListOf<HTMLButtonElement>;

  private alertTimeout: number | null = null;
  private lastScreen = '';

  constructor(sim: EmpireSimulation, audio: AudioController) {
    this.sim = sim;
    this.audio = audio;

    this.topHud = document.getElementById('top-hud')!;
    this.bottomHud = document.getElementById('bottom-hud')!;
    this.titleModal = document.getElementById('title-modal')!;
    this.gameoverModal = document.getElementById('gameover-modal')!;
    this.alertBanner = document.getElementById('alert-banner')!;
    this.guidanceStrip = document.getElementById('guidance-strip')!;

    this.hudDenarii = document.getElementById('hud-denarii')!;
    this.hudPax = document.getElementById('hud-pax')!;
    this.barPax = document.getElementById('bar-pax')!;
    this.hudStability = document.getElementById('hud-stability')!;
    this.barStability = document.getElementById('bar-stability')!;
    this.hudCities = document.getElementById('hud-cities')!;
    this.hudYear = document.getElementById('hud-year')!;

    this.btnSurvey = document.getElementById('btn-survey') as HTMLButtonElement;
    this.btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
    this.toolButtons = document.querySelectorAll<HTMLButtonElement>('.tool-btn');

    this.bindEvents();
    this.sync();
  }

  private bindEvents(): void {
    const startBtn = document.getElementById('btn-start') as HTMLButtonElement;
    startBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click', 0.6);
      this.sim.startGame();
      this.showAlert('Connect cities to Roma with Paved Roads [1] & Mountain Aqueducts [2]!', true, 5000);
      this.sync();
    });

    const restartBtn = document.getElementById('btn-restart') as HTMLButtonElement;
    restartBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click', 0.6);
      this.sim.reset('playing');
      this.sync();
    });

    this.toolButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('click', 0.5);
        const tool = btn.dataset.tool as ToolType;
        this.sim.selectedTool = tool;
        this.sync();
      });
    });

    this.btnSurvey.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click', 0.5);
      this.sim.toggleContours();
      this.sync();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click', 0.5);
      this.sim.paused = !this.sim.paused;
      this.sync();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.sync();
    });

    window.addEventListener('keydown', (e) => {
      if (this.sim.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        startBtn.click();
        return;
      }
      if (this.sim.screen !== 'playing') return;

      if (e.key === '1') this.selectTool('road');
      else if (e.key === '2') this.selectTool('aqueduct');
      else if (e.key === '3') this.selectTool('repair');
      else if (e.key === '4') this.selectTool('grain');
      else if (e.key === '5') this.selectTool('guards');
      else if (e.key === 'e' || e.key === 'E') {
        this.sim.toggleContours();
        this.audio.playSfx('click', 0.45);
        this.sync();
      } else if (e.key === ' ') {
        e.preventDefault();
        this.sim.paused = !this.sim.paused;
        this.sync();
      } else if (e.key === 'm' || e.key === 'M') {
        this.audio.toggleMute();
        this.sync();
      }
    });

    this.sim.onEvent((ev) => {
      if (ev.type === 'pave') this.audio.playSfx('pave', 0.65);
      else if (ev.type === 'aqueduct') this.audio.playSfx('aqueduct', 0.7);
      else if (ev.type === 'repair') this.audio.playSfx('repair', 0.65);
      else if (ev.type === 'coin') this.audio.playSfx('coin', 0.55);
      else if (ev.type === 'dispatch' || ev.type === 'calmed') {
        this.audio.playSfx('dispatch', 0.65);
        if (ev.message) this.showAlert(ev.message, true, 3600);
      } else if (ev.type === 'quake_warn') {
        if (ev.message) this.showAlert(ev.message, false, 3000);
      } else if (ev.type === 'quake') {
        this.audio.playSfx('quake', 0.85);
        if (ev.message) this.showAlert(ev.message, false, 5200);
      } else if (ev.type === 'riot') {
        this.audio.playSfx('riot', 0.78);
        if (ev.message) this.showAlert(ev.message, false, 5200);
      } else if (ev.type === 'stalled') {
        this.audio.playSfx('error', 0.6);
        if (ev.message) this.showAlert(ev.message, false, 4500);
      } else if (ev.type === 'error') {
        this.audio.playSfx('error', 0.5);
      } else if (ev.type === 'victory') {
        this.audio.playSfx('victory', 0.85);
      } else if (ev.type === 'defeat') {
        this.audio.playSfx('riot', 0.85);
      }
    });
  }

  private selectTool(tool: ToolType): void {
    this.sim.selectedTool = tool;
    this.audio.playSfx('click', 0.45);
    this.sync();
  }

  public showAlert(message: string, isInfo: boolean, durationMs = 4200): void {
    this.alertBanner.textContent = message;
    this.alertBanner.classList.toggle('info', isInfo);
    this.alertBanner.classList.add('visible');
    if (this.alertTimeout !== null) {
      window.clearTimeout(this.alertTimeout);
    }
    this.alertTimeout = window.setTimeout(() => {
      this.alertBanner.classList.remove('visible');
    }, durationMs);
  }

  public sync(): void {
    const s = this.sim.getSnapshot();

    // Screen visibility
    if (s.screen !== this.lastScreen) {
      this.lastScreen = s.screen;
      this.titleModal.classList.toggle('hidden', s.screen !== 'title');
      this.gameoverModal.classList.toggle('hidden', s.screen !== 'gameover');
      this.topHud.classList.toggle('hidden', s.screen !== 'playing');
      this.bottomHud.classList.toggle('hidden', s.screen !== 'playing');

      if (s.screen === 'gameover') {
        const titleEl = document.getElementById('end-title')!;
        const subEl = document.getElementById('end-subtitle')!;
        const descEl = document.getElementById('end-desc')!;
        if (s.victory) {
          subEl.textContent = 'Two Centuries of Prosperity';
          titleEl.textContent = 'Pax Romana Achieved!';
          descEl.textContent =
            'Your stone highways, gravity-fed aqueduct arches, and swift imperial logistics united Britain to Syria in lasting peace.';
        } else {
          subEl.textContent = 'Provincial Unrest';
          titleEl.textContent = 'Empire Fractured';
          descEl.textContent =
            'Prolonged shortages and uncalmed riots eroded imperial stability. Re-sight your groma and rebuild stronger!';
        }
        document.getElementById('end-denarii')!.textContent = `${s.totalDenariiEarned}`;
        document.getElementById('end-built')!.textContent = `${s.totalBuilt}`;
        document.getElementById('end-cities')!.textContent = `${s.citiesSupplied} / ${s.totalCities}`;
        document.getElementById('end-calmed')!.textContent = `${s.riotsCalmed}`;
      }
    }

    // Update top HUD values
    this.hudDenarii.textContent = `${s.denarii}`;
    this.hudPax.textContent = `${s.prosperity}%`;
    this.barPax.style.width = `${s.prosperity}%`;
    this.hudStability.textContent = `${s.stability}%`;
    this.barStability.style.width = `${s.stability}%`;
    this.barStability.classList.toggle('warn', s.stability < 60 && s.stability >= 30);
    this.barStability.classList.toggle('danger', s.stability < 30);
    this.hudStability.classList.toggle('crimson', s.stability < 35);
    this.hudCities.textContent = `${s.citiesSupplied} / ${s.totalCities}`;
    this.hudYear.textContent = s.yearLabel;

    // Buttons & active tool state
    this.btnSurvey.classList.toggle('active', s.showContours);
    this.btnPause.classList.toggle('active', s.paused);
    this.btnPause.textContent = s.paused ? 'Resume' : 'Pause';
    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Sound';
    this.btnMute.classList.toggle('active', this.audio.isMuted());

    this.toolButtons.forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.tool === s.selectedTool);
    });
    this.guidanceStrip.textContent = TOOL_GUIDANCE[s.selectedTool];
  }
}
