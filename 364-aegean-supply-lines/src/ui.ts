import { CampaignSimulation } from './simulation';
import { TributeLevel } from './types';

export interface UIActions {
  onStart: () => void;
  onRestart: () => void;
  onEndSeason: () => void;
  onToggleMute: () => boolean;
  onSetTribute: (hexId: string, level: TributeLevel) => void;
  onSendAid: (hexId: string) => void;
  onQuellRevolt: (hexId: string) => void;
  onReinforceWalls: () => void;
  onCommissionTrireme: () => void;
  onRepairFleet: (unitId: string) => void;
}

export class GameUI {
  private uiRoot = document.getElementById('ui-root')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private helpModal = document.getElementById('help-modal')!;
  private gameoverModal = document.getElementById('gameover-modal')!;

  private elSeason = document.getElementById('hud-season')!;
  private elCampaign = document.getElementById('hud-campaign')!;
  private elSilver = document.getElementById('res-silver')!;
  private elGrain = document.getElementById('res-grain')!;
  private elManpower = document.getElementById('res-manpower')!;
  private elWalls = document.getElementById('res-walls')!;
  private elBanner = document.getElementById('event-banner')!;
  private elLogBox = document.getElementById('log-box')!;

  private elInspTitle = document.getElementById('insp-title')!;
  private elInspTag = document.getElementById('insp-tag')!;
  private elInspDesc = document.getElementById('insp-desc')!;
  private elInspStats = document.getElementById('insp-stats')!;
  private elInspActions = document.getElementById('insp-actions')!;

  private elGoTitle = document.getElementById('go-title')!;
  private elGoBody = document.getElementById('go-body')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnTitleHelp = document.getElementById('btn-title-help') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnEndSeason = document.getElementById('end-season-btn') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private actions: UIActions;

  constructor(actions: UIActions) {
    this.actions = actions;

    this.btnStart.addEventListener('click', () => this.actions.onStart());
    this.btnRestart.addEventListener('click', () => this.actions.onRestart());
    this.btnEndSeason.addEventListener('click', () => this.actions.onEndSeason());

    this.btnTitleHelp.addEventListener('click', () => this.openHelp());
    this.btnHelp.addEventListener('click', () => this.openHelp());
    this.btnCloseHelp.addEventListener('click', () => this.closeHelp());
    this.helpModal.addEventListener('click', (e) => {
      if (e.target === this.helpModal) this.closeHelp();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.actions.onToggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });
  }

  public openHelp(): void {
    this.helpModal.classList.remove('hidden');
  }

  public closeHelp(): void {
    this.helpModal.classList.add('hidden');
  }

  public setBanner(text: string): void {
    this.elBanner.textContent = text;
  }

  public render(sim: CampaignSimulation): void {
    const s = sim.state;

    // Screen visibility
    if (s.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.uiRoot.classList.add('hidden');
      this.gameoverModal.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.uiRoot.classList.remove('hidden');

    if (s.screen === 'gameover') {
      this.gameoverModal.classList.remove('hidden');
      this.elGoTitle.textContent = s.victory
        ? 'Athenian Hegemony Secured!'
        : 'Collapse of the Delian League';
      this.elGoBody.innerHTML = `
        <p>${s.endReason}</p>
        <ul>
          <li><strong>Final Hegemony:</strong> ${s.hegemony} / ${s.targetHegemony}</li>
          <li><strong>Long Walls Defense:</strong> ${s.walls}%</li>
          <li><strong>Loyal Delian Islands:</strong> ${s.player.loyalIslands} / 5</li>
          <li><strong>Season Reached:</strong> Year ${s.year} · ${s.season}</li>
        </ul>
      `;
    } else {
      this.gameoverModal.classList.add('hidden');
    }

    // Top HUD
    const clampedSeason = Math.min(s.seasonIndex, s.maxSeasons);
    this.elSeason.textContent = `Year ${s.year} · ${s.season}`;
    this.elCampaign.textContent = `Season ${clampedSeason}/${s.maxSeasons} · Hegemony ${s.hegemony}/${s.targetHegemony}`;

    this.elSilver.textContent = String(s.silver);
    this.elSilver.classList.toggle('danger', s.silver <= 15);

    this.elGrain.textContent = String(s.grain);
    this.elGrain.classList.toggle('danger', s.grain <= 20);

    this.elManpower.textContent = String(s.manpower);
    this.elManpower.classList.toggle('danger', s.manpower <= 20);

    this.elWalls.textContent = `${s.walls}%`;
    this.elWalls.classList.toggle('danger', s.walls <= 35);

    // Event banner
    const routeNote = s.grainRouteOpen
      ? 'Black Sea Grain Route: OPEN'
      : 'WARNING: Black Sea Grain Route BLOCKADED!';
    this.elBanner.textContent = `${s.activeEvent.title}: ${s.activeEvent.description} | ${routeNote}`;

    // Campaign log
    this.elLogBox.innerHTML = s.logs
      .slice(0, 6)
      .map((l) => `<div class="log-entry ${l.tone}">${l.text}</div>`)
      .join('');

    // Inspector panel
    this.renderInspector(sim);
  }

  private renderInspector(sim: CampaignSimulation): void {
    const s = sim.state;
    const hex = sim.getHexById(s.selectedHexId);
    const unit = sim.getUnitById(s.selectedUnitId);

    this.elInspStats.innerHTML = '';
    this.elInspActions.innerHTML = '';

    if (unit && unit.faction === 'athens') {
      this.elInspTitle.textContent = unit.name;
      this.elInspTag.textContent = unit.kind === 'trireme' ? 'Athenian Fleet' : 'Grain Convoy';
      this.elInspTag.className = 'insp-tag athens';
      this.elInspDesc.textContent =
        unit.movesLeft > 0
          ? 'Tap any highlighted sea hex to sail or intercept Spartan raiders.'
          : 'No movement left this season. End Season to refresh oars.';

      this.elInspStats.innerHTML = `
        <span class="insp-stat">Strength: <strong>${unit.strength}%</strong></span>
        <span class="insp-stat">Moves: <strong>${unit.movesLeft}/${unit.maxMoves}</strong></span>
        <span class="insp-stat">Supply: <strong>${unit.isOverextended ? 'Overextended!' : 'Supplied'}</strong></span>
      `;

      if (unit.strength < 100) {
        this.addActionButton('Refit (-14S, -8M)', 'btn-primary', () =>
          this.actions.onRepairFleet(unit.id)
        );
      }

      // If standing on or adjacent to a revolting/defected island, show Quell button
      if (unit.kind === 'trireme') {
        const rebelHex = s.hexes.find(
          (h) =>
            h.terrain === 'island' &&
            (h.status === 'revolt' || h.status === 'defected') &&
            Math.abs(h.col - unit.col) <= 1 &&
            Math.abs(h.row - unit.row) <= 1
        );
        if (rebelHex) {
          this.addActionButton(`Quell ${rebelHex.name} (-10M)`, 'btn-danger', () =>
            this.actions.onQuellRevolt(rebelHex.id)
          );
        }
      }
      return;
    }

    if (!hex) {
      this.elInspTitle.textContent = 'Aegean Sea Chart';
      this.elInspTag.textContent = 'Overview';
      this.elInspTag.className = 'insp-tag';
      this.elInspDesc.textContent = 'Tap any Athenian trireme, Delian island, or Athens to issue orders.';
      return;
    }

    const unitsHere = sim.getUnitsAt(hex.col, hex.row);
    const spartaHere = unitsHere.find((u) => u.faction === 'sparta');

    this.elInspTitle.textContent = hex.name;

    if (hex.terrain === 'athens') {
      this.elInspTag.textContent = 'Delian Capital';
      this.elInspTag.className = 'insp-tag athens';
      this.elInspDesc.textContent =
        'The Long Walls link Athens to Piraeus harbor, keeping the city fed by sea while Sparta ravages Attica.';
      this.elInspStats.innerHTML = `
        <span class="insp-stat">Walls: <strong>${s.walls}/100</strong></span>
        <span class="insp-stat">Grain Route: <strong>${s.grainRouteOpen ? 'Open (+28)' : 'Blockaded!'}</strong></span>
      `;
      this.addActionButton('Reinforce Walls (-20S, -10M)', 'btn-primary', () =>
        this.actions.onReinforceWalls()
      );
      this.addActionButton('Build Trireme (-32S, -16M)', 'btn-gold', () =>
        this.actions.onCommissionTrireme()
      );
    } else if (hex.terrain === 'island') {
      const status = hex.status ?? 'loyal';
      const tribute = hex.tribute ?? 'standard';
      this.elInspTag.textContent = status.toUpperCase();
      this.elInspTag.className = `insp-tag ${status}`;

      if (status === 'defected') {
        this.elInspDesc.textContent =
          'Defected to the Peloponnesian League! Move an Athenian Trireme adjacent to reclaim this island.';
      } else if (status === 'revolt') {
        this.elInspDesc.textContent =
          'In open revolt! Send diplomatic aid or move an Athenian Trireme nearby before it defects to Sparta.';
      } else {
        this.elInspDesc.textContent =
          'Tributary Delian League ally. Adjust silver tribute or send grain aid to keep loyalty high.';
      }

      const base = hex.baseSilver ?? 12;
      const silverPreview =
        tribute === 'light'
          ? Math.round(base * 0.55)
          : tribute === 'heavy'
          ? Math.round(base * 1.55)
          : base;

      this.elInspStats.innerHTML = `
        <span class="insp-stat">Loyalty: <strong>${hex.loyalty ?? 0}%</strong></span>
        <span class="insp-stat">Tribute: <strong>${tribute.toUpperCase()} (+${silverPreview}S)</strong></span>
      `;

      if (status !== 'revolt' && status !== 'defected') {
        (['light', 'standard', 'heavy'] as TributeLevel[]).forEach((lvl) => {
          const label = lvl === 'light' ? 'Light (+Loy)' : lvl === 'standard' ? 'Standard' : 'Heavy (++S)';
          const cls = tribute === lvl ? 'btn-gold' : '';
          this.addActionButton(label, cls, () => this.actions.onSetTribute(hex.id, lvl));
        });
      }

      if (status !== 'defected') {
        this.addActionButton('Send Aid (-14S,-8G)', 'btn-primary', () =>
          this.actions.onSendAid(hex.id)
        );
      }
      if (status === 'revolt' || status === 'defected') {
        this.addActionButton('Quell Revolt (-10M)', 'btn-danger', () =>
          this.actions.onQuellRevolt(hex.id)
        );
      }
    } else if (hex.terrain === 'sparta' || hex.terrain === 'peloponnese') {
      this.elInspTag.textContent = 'Peloponnesian League';
      this.elInspTag.className = 'insp-tag sparta';
      this.elInspDesc.textContent =
        'Sparta\'s land-based hoplite heartland. Launches Spring & Summer harvest raids into Attica.';
      if (spartaHere) {
        this.elInspStats.innerHTML = `<span class="insp-stat">Force: <strong>${spartaHere.name}</strong></span>`;
      }
    } else if (hex.terrain === 'grain_port') {
      this.elInspTag.textContent = 'Grain Gate';
      this.elInspTag.className = 'insp-tag loyal';
      this.elInspDesc.textContent =
        'The Hellespont gateway to Black Sea grain. Keep the golden sea lane clear to feed Athens.';
    } else if (spartaHere) {
      this.elInspTag.textContent = 'Enemy Raider';
      this.elInspTag.className = 'insp-tag sparta';
      this.elInspDesc.textContent = `${spartaHere.name} is contesting Aegean waters! Select an Athenian Trireme to intercept and sink it.`;
      this.elInspStats.innerHTML = `<span class="insp-stat">Strength: <strong>${spartaHere.strength}%</strong></span>`;
    } else {
      this.elInspTag.textContent = hex.isGrainLane ? 'Grain Lane' : hex.terrain === 'sea' ? 'Open Sea' : 'Coastline';
      this.elInspTag.className = 'insp-tag';
      this.elInspDesc.textContent = hex.isGrainLane
        ? 'Vital Black Sea grain sea-lane. Keep clear of Peloponnesian raiders.'
        : hex.terrain === 'sea'
        ? 'Navigable Aegean waters. Select an Athenian Trireme to sail here.'
        : 'Rocky mainland coast — impassable to triremes.';
    }
  }

  private addActionButton(label: string, extraClass: string, onClick: () => void): void {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn-bronze ${extraClass}`.trim();
    btn.textContent = label;
    btn.addEventListener('click', onClick);
    this.elInspActions.appendChild(btn);
  }
}
