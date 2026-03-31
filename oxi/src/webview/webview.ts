import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

// We rely on the global CSS injected by the webview HTML
@customElement('app-sidebar')
export class AppSidebar extends LitElement {
  
  @state()
  private _loading = true;

  @state()
  private _error?: string;

  @state()
  private _data?: any;

  @state()
  private _history?: any;

  @state()
  private _language: 'pt-br' | 'en' = 'pt-br';

  private t(key: string): string {
    const dict: Record<string, { 'pt-br': string; 'en': string }> = {
      'not_connected': { 'pt-br': 'Não Conectado', 'en': 'Not Connected' },
      'unknown_plan': { 'pt-br': 'Plano Desconhecido', 'en': 'Unknown Plan' },
      'reset': { 'pt-br': 'Renova em:', 'en': 'Reset:' },
      'no_quota': { 'pt-br': 'Sem dados de cota disponíveis', 'en': 'No quota data available' },
      'unlimited_premium': { 'pt-br': 'Chat Premium Ilimitado', 'en': 'Unlimited Premium Chat' },
      'premium_quota': { 'pt-br': 'Cota Premium', 'en': 'Premium Quota' },
      'burn_rate': { 'pt-br': 'Análise de Consumo', 'en': 'Burn Rate Analysis' },
      'daily_avg': { 'pt-br': 'Média Diária:', 'en': 'Daily Avg:' },
      'daily_unit': { 'pt-br': '/ dia', 'en': '/ day' },
      'insufficient_data': { 'pt-br': 'Dados históricos insuficientes.', 'en': 'Insufficient historic data.' },
      'refreshing_collects': { 'pt-br': ' Atualizar periodicamente coleta dados.', 'en': ' Refreshing periodically collects data.' },
      'refresh': { 'pt-br': 'Atualizar', 'en': 'Refresh' },
      'retry': { 'pt-br': 'Tentar novamente', 'en': 'Retry' }
    };
    return dict[key]?.[this._language] || key;
  }

  // Do not use Shadow DOM since we want to inherit global vscode styles AND codicons
  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('message', this.handleMessage.bind(this));
  }

  disconnectedCallback() {
    window.removeEventListener('message', this.handleMessage.bind(this));
    super.disconnectedCallback();
  }

  private handleMessage(event: MessageEvent) {
    const message = event.data;
    if (message.type === 'update') {
      this._data = message.data;
      this._history = message.history;
      if (message.language) this._language = message.language;
      this._loading = false;
      this._error = undefined;
    } else if (message.type === 'language_update') {
      this._language = message.language;
      this.requestUpdate();
    } else if (message.type === 'loading') {
      this._loading = true;
    } else if (message.type === 'error') {
      this._error = message.error;
      this._loading = false;
    }
  }

  private getPremiumQuota() {
    if (!this._data || !this._data.quota_snapshots) return undefined;
    const quotas = Object.values(this._data.quota_snapshots) as any[];
    return quotas.find(q => q.quota_id === 'premium_interactions');
  }

  private renderUserInfo() {
    const email = this._data?.github_email || this.t('not_connected');
    const plan = this._data?.copilot_plan || this.t('unknown_plan');
    const resetDate = new Date(this._data?.quota_reset_date_utc || Date.now()).toLocaleDateString();

    return html`
      <div class="user-info-card" style="position: relative;">
        <div class="user-header" style="padding-right: 50px;">
          <div class="user-profile-info">
            <span class="codicon codicon-github"></span>
            <span class="user-email">${email}</span>
          </div>
          <span class="tier-badge">${plan}</span>
        </div>
        <div class="user-row">
          <span class="user-label">${this.t('reset')}</span>
          <span class="user-value">${resetDate}</span>
        </div>
      </div>
    `;
  }

  private renderArcGauge() {
    const q = this.getPremiumQuota();
    if (!q) return html`<div class="pies-container">${this.t('no_quota')}</div>`;

    if (q.unlimited) {
      return html`
      <div class="pies-container style-semi-arc">
        <div class="gauge-container">
            <div class="gauge-info">
              <span class="gauge-label">${this.t('unlimited_premium')}</span>
            </div>
            <div class="gauge-value" style="color: var(--vscode-charts-green)">∞</div>
        </div>
      </div>`;
    }

    const total = q.entitlement;
    const remaining = q.quota_remaining;
    const used = total - remaining;
    
    // SVG arc drawing calculations
    // 半径/Radius
    const r = 40;
    // Length of the semi-circle circumference: π * r
    const c = Math.PI * r; 
    
    // Stroke offset based on usage %. Wait: we want to show remaining or used? Let's show used visually (fill the bar).
    // Or Remaining! Typically gauge fills up as you use.
    const usedPct = total > 0 ? (used / total) : 0;
    
    // stroke-dasharray is c.
    // stroke-dashoffset initially c, as it fills goes to 0. 
    // stroke-dashoffset = c - (c * usedPct)
    const strokeDashoffset = c - (c * usedPct);

    // Color Logic
    const isOver = remaining < 0;
    let color = 'var(--vscode-charts-green)'; // > 50% remaining
    const percentRemaining = total > 0 ? (remaining / total) : 0;

    if (isOver) {
      color = 'var(--vscode-charts-red)';
    } else if (percentRemaining < 0.20) {
      color = 'var(--vscode-charts-red)';
    } else if (percentRemaining <= 0.50) {
      color = 'var(--vscode-charts-yellow)';
    }

    const formattedPercent = (percentRemaining * 100).toFixed(1);

    return html`
      <div class="pies-container style-semi-arc">
        <div class="gauge-container">
          <div class="gauge-visual">
            <svg class="gauge-svg" viewBox="0 0 100 60">
              <!-- Path from left (-40) to right (40) via a top (-40) arc using rx=40, ry=40 -->
              <path class="gauge-track-bg" d="M 10,50 A 40,40 0 0,1 90,50" />
              <path class="gauge-fill" d="M 10,50 A 40,40 0 0,1 90,50" 
                    style="stroke-dasharray: ${c}; stroke-dashoffset: ${strokeDashoffset}; stroke: ${color};" />
            </svg>
            <div class="gauge-center-text">
              <div class="gauge-value" style="color: ${color}">${formattedPercent}%</div>
            </div>
          </div>
          <div class="gauge-info">
            <span class="gauge-label">${this.t('premium_quota')}<br/><span style="font-weight: normal; opacity: 0.8">${used} / ${total}</span></span>
          </div>
        </div>
      </div>
    `;
  }

  private renderActionCard() {
    const pred = this._history?.prediction;
    const totalSnapshots = this._history?.totalSnapshots || 0;

    return html`
      <div class="action-card">
        <div class="action-label">
          <span class="codicon codicon-graph"></span> ${this.t('burn_rate')}
        </div>
        
        ${pred !== undefined && pred !== null ? html`
          <div class="trend-container">
            <div class="trend-row">
              <span class="trend-label">${this.t('daily_avg')}</span>
              <span class="trend-value">${pred} ${this.t('daily_unit')}</span>
            </div>
          </div>
        ` : html`
          <div style="font-size: 0.8rem; opacity: 0.7; padding: 4px 0;">
            ${this.t('insufficient_data')}${totalSnapshots < 2 ? this.t('refreshing_collects') : ''}
          </div>
        `}
      </div>

      <div class="action-card" style="box-shadow: none; border: none; background: transparent; padding: 0;">
        <div class="action-buttons">
          <button class="action-btn" @click="${() => this.sendCommand('refresh')}">
            <span class="codicon codicon-refresh"></span> ${this.t('refresh')}
          </button>
        </div>
      </div>
    `;
  }

  private sendCommand(command: string, arg?: any) {
    const vscode = acquireVsCodeApi();
    if (command === 'setLanguage') {
      vscode.postMessage({ command, language: arg });
    } else {
      vscode.postMessage({ command });
    }
  }

  render() {
    if (this._loading && !this._data) {
      return html`
        <div class="loading">
          <span class="codicon codicon-loading spin"></span> 
        </div>
      `;
    }

    if (this._error) {
      return html`
        <div style="padding: 12px; color: var(--vscode-charts-red)">
          <span class="codicon codicon-error"></span> ${this._error}
          <br/><br/>
          <button class="action-btn" @click="${() => this.sendCommand('refresh')}">${this.t('retry')}</button>
        </div>
      `;
    }

    return html`
      ${this.renderUserInfo()}
      ${this.renderArcGauge()}
      ${this.renderActionCard()}
    `;
  }
}

// Ensure acquireVsCodeApi doesn't throw in global
declare global {
  function acquireVsCodeApi(): any;
}
