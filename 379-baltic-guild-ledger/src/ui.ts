import { GOOD_ORDER, GOODS, PORTS } from './data';
import { SoundController, type SfxKey } from './audio';
import { GuildEconomy } from './sim';
import { FleetSize, FolioTab, PaymentMethod, SimSnapshot } from './types';

interface DraftConfig {
  payment: PaymentMethod;
  ships: FleetSize;
  insured: boolean;
}

export class ParchmentUI {
  private economy: GuildEconomy;
  private sound: SoundController;
  private activeTab: FolioTab = 'inspect';
  private collapsed = false;
  private lastPhase = 'planning';
  private voyageDrafts = new Map<string, DraftConfig>();

  private topHud = document.getElementById('top-hud')!;
  private eventRibbon = document.getElementById('event-ribbon')!;
  private workspaceRow = document.getElementById('workspace-row')!;
  private stockStrip = document.getElementById('stock-strip')!;
  private folioPanel = document.getElementById('folio-panel')!;
  private folioBody = document.getElementById('folio-body')!;
  private footerStatus = document.getElementById('footer-status')!;
  private btnSailSeason = document.getElementById('btn-sail-season') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnCollapse = document.getElementById('btn-collapse') as HTMLButtonElement;
  private titleModal = document.getElementById('title-modal')!;
  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private endModal = document.getElementById('end-modal')!;
  private endModalContent = document.getElementById('end-modal-content')!;
  private toastArea = document.getElementById('toast-area')!;

  private hudSeason = document.getElementById('hud-season')!;
  private hudCash = document.getElementById('hud-cash')!;
  private hudDebtBox = document.getElementById('hud-debt-box')!;
  private hudDebt = document.getElementById('hud-debt')!;
  private hudRep = document.getElementById('hud-rep')!;
  private hudEquity = document.getElementById('hud-equity')!;
  private badgeInspect = document.getElementById('badge-inspect')!;
  private badgeVoyages = document.getElementById('badge-voyages')!;

  constructor(economy: GuildEconomy, sound: SoundController) {
    this.economy = economy;
    this.sound = sound;
    this.bindStaticEvents();
    this.economy.on('change', (snap: SimSnapshot) => this.render(snap));
    this.economy.on('feedback', (fb: { type: string; sfx?: SfxKey; toast?: string }) => {
      if (fb.sfx) this.sound.play(fb.sfx);
      if (fb.toast) this.showToast(fb.toast, fb.type === 'bad');
    });
    this.render(this.economy.getSnapshot());
  }

  private bindStaticEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.sound.unlockAndStartMusic();
      this.sound.play('wax_seal');
      this.economy.startGame();
    });

    this.btnMute.addEventListener('click', () => {
      this.sound.unlockAndStartMusic();
      const muted = this.sound.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.btnCollapse.addEventListener('click', () => {
      this.collapsed = !this.collapsed;
      this.folioPanel.classList.toggle('collapsed', this.collapsed);
      this.btnCollapse.textContent = this.collapsed ? '▴' : '▾';
    });

    this.btnSailSeason.addEventListener('click', () => {
      this.sound.unlockAndStartMusic();
      this.economy.startSailingSeason();
    });

    document.querySelectorAll<HTMLButtonElement>('.folio-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab as FolioTab;
        if (tab) this.openTab(tab);
      });
    });
  }

  public openTab(tab: FolioTab): void {
    this.activeTab = tab;
    this.collapsed = false;
    this.folioPanel.classList.remove('collapsed');
    this.btnCollapse.textContent = '▾';
    this.sound.play('quill', 0.45);
    this.render(this.economy.getSnapshot());
  }

  private getDraft(contractId: string, snap: SimSnapshot): DraftConfig {
    let draft = this.voyageDrafts.get(contractId);
    if (!draft) {
      draft = {
        payment: snap.reputation >= 40 ? 'bill_of_exchange' : 'bullion',
        ships: 2,
        insured: true,
      };
      this.voyageDrafts.set(contractId, draft);
    }
    if (draft.payment === 'bill_of_exchange' && snap.reputation < 40) {
      draft.payment = 'bullion';
    }
    return draft;
  }

  private showToast(message: string, isBad: boolean): void {
    const el = document.createElement('div');
    el.className = `toast${isBad ? ' bad' : ''}`;
    el.textContent = message;
    this.toastArea.appendChild(el);
    while (this.toastArea.children.length > 3) {
      this.toastArea.firstChild?.remove();
    }
    window.setTimeout(() => {
      el.remove();
    }, 4200);
  }

  public render(snap: SimSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    if (snap.phase !== this.lastPhase) {
      if (snap.phase === 'sailing') {
        this.collapsed = true;
        this.folioPanel.classList.add('collapsed');
        this.btnCollapse.textContent = '▴';
      } else if (snap.phase === 'planning') {
        this.collapsed = false;
        this.folioPanel.classList.remove('collapsed');
        this.btnCollapse.textContent = '▾';
        this.activeTab = 'inspect';
      }
      this.lastPhase = snap.phase;
    }

    this.titleModal.classList.toggle('hidden', snap.screen !== 'title');
    this.topHud.style.display = isPlaying ? 'flex' : 'none';
    this.eventRibbon.style.display = isPlaying ? 'block' : 'none';
    this.workspaceRow.style.display = isPlaying ? 'flex' : 'none';

    // Top HUD stats
    this.hudSeason.textContent = `${snap.season} / ${snap.maxSeasons}`;
    this.hudCash.textContent = `${snap.cash} Mk`;
    this.hudDebt.textContent = `${snap.creditDebt} / ${snap.creditLimit}`;
    this.hudRep.textContent = `${snap.reputation} / ${snap.targetReputation}`;
    this.hudEquity.textContent = `${snap.netEquity} / ${snap.targetEquity}`;

    // Pulse outstanding debts in crimson red ink!
    const hasDebt = snap.creditDebt > 0;
    this.hudDebtBox.classList.toggle('debt-pulse', hasDebt);
    this.folioPanel.classList.toggle('debt-alert', snap.creditDebt >= snap.creditLimit * 0.65);

    // Event / Currency Devaluation Ribbon
    this.eventRibbon.classList.toggle('alert', snap.devaluationActive);
    this.eventRibbon.innerHTML = `<strong>${snap.currentEvent.title}:</strong> ${snap.currentEvent.description}`;

    // Warehouse Stock Strip
    this.stockStrip.innerHTML = GOOD_ORDER.map((g) => {
      const m = GOODS[g];
      return `<div class="stock-item"><img src="${m.sprite}" alt="${m.name}" /><span>${m.name.split(' ')[1] || m.name}: ${snap.inventory[g]}</span></div>`;
    }).join('');

    // Tab badges & active state
    const pendingInspections = snap.pendingBatches.filter((b) => b.status === 'pending').length;
    const openContracts = snap.contracts.filter((c) => !c.dispatched).length;
    this.badgeInspect.textContent = String(pendingInspections);
    this.badgeInspect.style.display = pendingInspections > 0 ? 'inline-flex' : 'none';
    this.badgeVoyages.textContent = String(openContracts);
    this.badgeVoyages.style.display = openContracts > 0 ? 'inline-flex' : 'none';

    document.querySelectorAll<HTMLButtonElement>('.folio-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === this.activeTab);
    });

    // Footer status & Sail Season CTA
    if (snap.phase === 'sailing') {
      this.footerStatus.textContent = `Cogs at sea (${snap.activeVoyages.length} active voyage${snap.activeVoyages.length === 1 ? '' : 's'})...`;
      this.btnSailSeason.disabled = true;
      this.btnSailSeason.textContent = 'Sailing...';
    } else {
      const dispatched = snap.activeVoyages.length;
      this.footerStatus.textContent =
        dispatched > 0
          ? `${dispatched} voyage${dispatched > 1 ? 's' : ''} ready at the piers.`
          : pendingInspections > 0
            ? `${pendingInspections} apprentice batch${pendingInspections > 1 ? 'es' : ''} awaiting seal.`
            : 'Dispatch cogs or advance season.';
      this.btnSailSeason.disabled = false;
      this.btnSailSeason.textContent = dispatched > 0 ? `Sail Season (${dispatched})` : 'End Season';
    }

    // Active tab body
    if (this.activeTab === 'inspect') {
      this.renderInspectTab(snap);
    } else if (this.activeTab === 'voyages') {
      this.renderVoyagesTab(snap);
    } else {
      this.renderLedgerTab(snap);
    }

    // Victory / Bankruptcy Modal
    if (snap.screen === 'gameover') {
      this.renderEndModal(snap);
      this.endModal.classList.remove('hidden');
    } else {
      this.endModal.classList.add('hidden');
    }
  }

  private renderInspectTab(snap: SimSnapshot): void {
    const pending = snap.pendingBatches.filter((b) => b.status === 'pending');
    if (pending.length === 0) {
      this.folioBody.innerHTML = `
        <div class="card">
          <h3 class="card-title">All Season ${snap.season} Goods Inspected</h3>
          <p class="card-sub">Your Lübeck guild seal has been applied to every apprentice delivery. Open the <strong>Voyages</strong> tab to charter cogs for Bruges, Bergen, Novgorod, or London.</p>
          <div class="card-actions">
            <button class="btn-sage" id="btn-go-voyages">Open Voyages</button>
          </div>
        </div>
      `;
      this.folioBody.querySelector('#btn-go-voyages')?.addEventListener('click', () => this.openTab('voyages'));
      return;
    }

    this.folioBody.innerHTML = pending
      .map((b) => {
        const meta = GOODS[b.good];
        return `
        <div class="card">
          <div class="card-head">
            <img class="card-icon" src="${meta.sprite}" alt="${meta.name}" />
            <div>
              <h3 class="card-title">${b.units} ${meta.name} (${meta.baseValue * b.units} Mk)</h3>
              <p class="card-sub">Apprentice: ${b.apprenticeName}</p>
            </div>
          </div>
          <div class="inspect-note">“${b.inspectionNote}”</div>
          <div class="card-actions">
            <button class="btn-sage" data-inspect="approve" data-id="${b.id}" ${snap.phase !== 'planning' ? 'disabled' : ''}>Approve Seal</button>
            <button class="btn-ink" data-inspect="rework" data-id="${b.id}" ${snap.phase !== 'planning' ? 'disabled' : ''}>Rework (-12 Mk)</button>
          </div>
        </div>
      `;
      })
      .join('');

    this.folioBody.querySelectorAll<HTMLButtonElement>('[data-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id!;
        const decision = btn.dataset.inspect as 'approve' | 'rework';
        this.economy.inspectBatch(id, decision);
      });
    });
  }

  private renderVoyagesTab(snap: SimSnapshot): void {
    const html = snap.contracts
      .map((c) => {
        const port = PORTS[c.portId];
        const meta = GOODS[c.good];
        const stock = snap.inventory[c.good];
        const hasStock = stock >= c.unitsRequired;
        const draft = this.getDraft(c.id, snap);
        const quote = this.economy.quoteVoyage(c.id, draft.payment, draft.ships, draft.insured)!;

        if (c.dispatched) {
          return `
            <div class="card" style="opacity:0.78;">
              <div class="card-head">
                <img class="card-icon" src="${meta.sprite}" alt="${meta.name}" />
                <div>
                  <h3 class="card-title">${port.name} · Dispatched</h3>
                  <p class="card-sub">${c.unitsRequired} ${meta.name} loaded at the pier. Click <strong>Sail Season</strong> to depart!</p>
                </div>
              </div>
            </div>
          `;
        }

        const stormPct = Math.round(c.stormRisk * 100);
        const piratePct = Math.round(quote.effectivePirateRisk * 100);
        const isDangerSingle = draft.ships === 1 && !draft.insured;

        return `
          <div class="card">
            <div class="card-head">
              <img class="card-icon" src="${meta.sprite}" alt="${meta.name}" />
              <div>
                <h3 class="card-title">${port.name} · +${c.grossPayout} Mk</h3>
                <p class="card-sub">Needs ${c.unitsRequired} ${meta.name} (In stock: ${stock}) · ${port.region}</p>
              </div>
            </div>
            <div class="risk-row">
              <span class="pill ${stormPct >= 40 ? 'danger' : ''}">Storm: ${stormPct}%</span>
              <span class="pill ${piratePct > 0 ? 'danger' : 'safe'}">Piracy: ${piratePct}%</span>
              <span class="pill ${isDangerSingle ? 'danger' : 'safe'}">${quote.stormLossPreview}</span>
            </div>

            <div class="option-group">
              <span class="option-label">Settlement Method</span>
              <div class="segmented">
                <button class="seg-btn ${draft.payment === 'bill_of_exchange' ? 'selected' : ''}" data-draft-pay="bill_of_exchange" data-id="${c.id}" ${!quote.canUseBill ? 'disabled' : ''}>
                  Bill of Exchange${quote.canUseBill ? ` (${quote.billFee} Mk)` : ' (40+ Rep)'}
                </button>
                <button class="seg-btn ${draft.payment === 'bullion' ? (snap.devaluationActive ? 'warn-selected' : 'selected') : ''}" data-draft-pay="bullion" data-id="${c.id}">
                  Gold Bullion${snap.devaluationActive ? ` (+${quote.bullionSurcharge} Deval!)` : ' (Pirate Risk)'}
                </button>
              </div>
            </div>

            <div class="option-group">
              <span class="option-label">Fleet Risk Pooling &amp; Marine Insurance</span>
              <div class="segmented">
                <button class="seg-btn ${draft.ships === 1 ? (isDangerSingle ? 'warn-selected' : 'selected') : ''}" data-draft-ships="1" data-id="${c.id}">1 Cog (15)</button>
                <button class="seg-btn ${draft.ships === 2 ? 'selected' : ''}" data-draft-ships="2" data-id="${c.id}">2 Cogs (28)</button>
                <button class="seg-btn ${draft.ships === 3 ? 'selected' : ''}" data-draft-ships="3" data-id="${c.id}">3 Cogs (40)</button>
                <button class="seg-btn ${draft.insured ? 'selected' : ''}" data-draft-ins="toggle" data-id="${c.id}">
                  ${draft.insured ? `Insured (${quote.insurancePremium})` : 'Uninsured'}
                </button>
              </div>
            </div>

            <div class="card-actions">
              <button class="btn-wax" data-dispatch="${c.id}" ${!hasStock || !quote.canAffordWithCredit || snap.phase !== 'planning' ? 'disabled' : ''}>
                ${
                  !hasStock
                    ? `Need ${meta.name}`
                    : `Dispatch (${quote.totalUpfront} Mk${quote.needsCreditDraw > 0 ? ` · ${quote.needsCreditDraw} Credit` : ''})`
                }
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    this.folioBody.innerHTML = html;

    this.folioBody.querySelectorAll<HTMLButtonElement>('[data-draft-pay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = this.getDraft(btn.dataset.id!, snap);
        d.payment = btn.dataset.draftPay as PaymentMethod;
        this.sound.play('quill', 0.4);
        this.render(this.economy.getSnapshot());
      });
    });

    this.folioBody.querySelectorAll<HTMLButtonElement>('[data-draft-ships]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = this.getDraft(btn.dataset.id!, snap);
        d.ships = Number(btn.dataset.draftShips) as FleetSize;
        this.sound.play('quill', 0.4);
        this.render(this.economy.getSnapshot());
      });
    });

    this.folioBody.querySelectorAll<HTMLButtonElement>('[data-draft-ins]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = this.getDraft(btn.dataset.id!, snap);
        d.insured = !d.insured;
        this.sound.play('quill', 0.4);
        this.render(this.economy.getSnapshot());
      });
    });

    this.folioBody.querySelectorAll<HTMLButtonElement>('[data-dispatch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.dispatch!;
        const d = this.getDraft(id, snap);
        this.economy.dispatchVoyage(id, d.payment, d.ships, d.insured);
      });
    });
  }

  private renderLedgerTab(snap: SimSnapshot): void {
    const totalAssets = snap.cash + snap.inventoryValue + snap.billsReceivable + snap.fleetValue;
    const headroom = Math.max(0, snap.creditLimit - snap.creditDebt);

    this.folioBody.innerHTML = `
      <div class="ledger-grid">
        <div class="ledger-col">
          <h4>Assets (Dr.)</h4>
          <div class="ledger-line"><span>Silver Coin</span><span>${snap.cash} Mk</span></div>
          <div class="ledger-line"><span>Warehouse Goods</span><span>${snap.inventoryValue} Mk</span></div>
          <div class="ledger-line"><span>Bills Receivable</span><span>${snap.billsReceivable} Mk</span></div>
          <div class="ledger-line"><span>Wharf &amp; Cogs</span><span>${snap.fleetValue} Mk</span></div>
          <div class="ledger-line total"><span>Total Assets</span><span>${totalAssets} Mk</span></div>
        </div>
        <div class="ledger-col">
          <h4>Liabilities &amp; Equity (Cr.)</h4>
          <div class="ledger-line ${snap.creditDebt > 0 ? 'debt-pulse' : ''}" style="padding:2px 4px;">
            <span>Bank Debt</span><span>${snap.creditDebt} Mk</span>
          </div>
          <div class="ledger-line"><span>Credit Limit</span><span>${snap.creditLimit} Mk</span></div>
          <div class="ledger-line"><span>Interest Rate</span><span>10% / season</span></div>
          <div class="ledger-line"><span>Net Equity</span><span>${snap.netEquity} Mk</span></div>
          <div class="ledger-line total"><span>Balanced Total</span><span>${snap.creditDebt + snap.netEquity} Mk</span></div>
        </div>
      </div>

      <div class="card">
        <div class="option-label">Lübeck Banking House Credit Line (Headroom: ${headroom} Mk)</div>
        <div class="card-actions">
          <button class="btn-ink" id="btn-borrow-50" ${headroom < 10 || snap.phase !== 'planning' ? 'disabled' : ''}>Borrow 50 Mk</button>
          <button class="btn-sage" id="btn-repay-50" ${snap.creditDebt <= 0 || snap.cash <= 0 || snap.phase !== 'planning' ? 'disabled' : ''}>Repay 50 Mk</button>
        </div>
      </div>

      <div class="card">
        <div class="option-label">Double-Entry Journal (Latest Entries)</div>
        <div class="journal-list">
          ${snap.ledger
            .slice(0, 10)
            .map(
              (e) => `
            <div class="journal-entry ${e.isWarning ? 'red-ink' : ''}">
              <span><strong>S${e.season}</strong> ${e.description}<br/><small>Dr. ${e.debitAccount} / Cr. ${e.creditAccount}</small></span>
              <span style="white-space:nowrap;">${e.amount} Mk</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    this.folioBody.querySelector('#btn-borrow-50')?.addEventListener('click', () => this.economy.borrowCredit(50));
    this.folioBody.querySelector('#btn-repay-50')?.addEventListener('click', () => this.economy.repayCredit(50));
  }

  private renderEndModal(snap: SimSnapshot): void {
    const isWin = snap.phase === 'victory';
    this.endModalContent.innerHTML = `
      <img src="assets/sprites/merchant.png" alt="Lubeck Merchant" class="title-crest" />
      <h2 class="scroll-title" style="color:${isWin ? 'var(--sage)' : 'var(--crimson)'};">
        ${isWin ? 'Hanseatic Kontor Master!' : 'Counting House Bankrupt'}
      </h2>
      <p class="scroll-subtitle">${snap.endReason}</p>
      <div class="ledger-grid" style="text-align:left; margin-bottom:16px;">
        <div class="ledger-col">
          <h4>Final Standing</h4>
          <div class="ledger-line"><span>Seasons Completed</span><span>${snap.season} / ${snap.maxSeasons}</span></div>
          <div class="ledger-line"><span>Guild Reputation</span><span>${snap.reputation}</span></div>
        </div>
        <div class="ledger-col">
          <h4>Final Balance</h4>
          <div class="ledger-line"><span>Net Equity</span><span>${snap.netEquity} Mk</span></div>
          <div class="ledger-line ${snap.creditDebt > 0 ? 'debt-pulse' : ''}"><span>Bank Debt</span><span>${snap.creditDebt} Mk</span></div>
        </div>
      </div>
      <button class="btn-wax start-cta" id="btn-restart-game">Open New Ledger</button>
    `;

    this.endModalContent.querySelector('#btn-restart-game')?.addEventListener('click', () => {
      this.voyageDrafts.clear();
      this.activeTab = 'inspect';
      this.sound.play('wax_seal');
      this.economy.reset(true);
    });
  }
}
