import * as vscode from "vscode";

interface QuotaSnapshot {
  quota_id: string;
  timestamp_utc: string;
  entitlement: number;
  quota_remaining: number;
  remaining: number;
  percent_remaining: number;
  unlimited: boolean;
  overage_permitted: boolean;
  overage_count: number;
}

interface CopilotUserData {
  copilot_plan: string;
  chat_enabled: boolean;
  access_type_sku: string;
  assigned_date: string;
  organization_list: any[];
  quota_snapshots: {
    [key: string]: QuotaSnapshot;
  };
  quota_reset_date_utc: string;
  quota_reset_date: string;
  tracking_id?: string;
  github_email?: string;
}

interface LocalSnapshot {
  timestamp: string;
  premium_remaining: number;
  premium_entitlement: number;
}

const SNAPSHOT_HISTORY_KEY = "copilotAntigravity.snapshotHistory";
const MAX_SNAPSHOTS = 90;

export function activate(context: vscode.ExtensionContext) {
  const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  statusBarItem.command = "copilot-antigravity.sidebar.focus"; // Focus view command
  statusBarItem.text = "$(loading~spin) Copilot";
  statusBarItem.show();
  context.subscriptions.push(statusBarItem);

  const provider = new CopilotAntigravityProvider(context.extensionUri, context, statusBarItem);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      CopilotAntigravityProvider.viewType,
      provider,
      {
        webviewOptions: { retainContextWhenHidden: true }
      }
    )
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("copilot-antigravity.refresh", () => {
      provider.loadCopilotData(true);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("copilot-antigravity.sidebar.focus", async () => {
      await vscode.commands.executeCommand("workbench.view.extension.copilot-antigravity");
    })
  );
}

class CopilotAntigravityProvider implements vscode.WebviewViewProvider {
  public static readonly viewType = "copilot.antigravity.sidebar";
  private _view?: vscode.WebviewView;
  private _snapshotHistory: LocalSnapshot[] = [];

  constructor(
    private readonly _extensionUri: vscode.Uri,
    private readonly _context: vscode.ExtensionContext,
    private readonly _statusBarItem: vscode.StatusBarItem
  ) {
    this._snapshotHistory = this._context.globalState.get<LocalSnapshot[]>(SNAPSHOT_HISTORY_KEY, []);
  }

  public resolveWebviewView(
    webviewView: vscode.WebviewView,
    context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken
  ) {
    this._view = webviewView;
    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri],
    };

    webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

    webviewView.webview.onDidReceiveMessage((message) => {
      if (message.command === 'refresh') {
        this.loadCopilotData(true);
      } else if (message.command === 'setLanguage') {
        vscode.workspace.getConfiguration().update('copilot-antigravity.language', message.language, vscode.ConfigurationTarget.Global);
      }
    });

    this._context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(e => {
      if (e.affectsConfiguration("copilot-antigravity.language") && this._view) {
        this._view.webview.postMessage({
          type: 'language_update',
          language: vscode.workspace.getConfiguration().get("copilot-antigravity.language", "pt-br")
        });
      }
    }));

    webviewView.onDidChangeVisibility(() => {
      if (webviewView.visible) {
        this.loadCopilotData(false);
      }
    });

    // initial load
    this.loadCopilotData(true);
  }

  public async loadCopilotData(forceRefresh = false) {
    if (this._view && forceRefresh) {
      this._view.webview.postMessage({ type: 'loading' });
    }

    try {
      const session = await vscode.authentication.getSession("github", ["user:email"], { createIfNone: true });
      if (!session) {
        throw new Error("Failed to authenticate with GitHub");
      }

      // We attempt to get the user email for the profile view
      let email = session.account.label;
      if (!email || !email.includes('@')) {
         const userRes = await fetch("https://api.github.com/user/emails", {
           headers: {
             Authorization: `Bearer ${session.accessToken}`,
             Accept: "application/json",
             "User-Agent": "VSCode-Copilot-Antigravity"
           }
         });
         if (userRes.ok) {
            const emails: any = await userRes.json();
            const primary = emails.find((e: any) => e.primary);
            if (primary) email = primary.email;
         }
      }

      const response = await fetch("https://api.github.com/copilot_internal/user", {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
          Accept: "application/json",
          "User-Agent": "VSCode-Copilot-Antigravity",
        },
      });

      if (!response.ok) {
        throw new Error(`GitHub API returned ${response.status}: ${response.statusText}`);
      }

      const apiData = (await response.json()) as Partial<CopilotUserData>;
      const data: CopilotUserData = {
        ...apiData,
        copilot_plan: (apiData.copilot_plan || ""),
        chat_enabled: Boolean(apiData.chat_enabled),
        access_type_sku: apiData.access_type_sku ?? "",
        assigned_date: apiData.assigned_date ?? "",
        organization_list: apiData.organization_list ?? [],
        quota_snapshots: apiData.quota_snapshots ?? {},
        quota_reset_date_utc: apiData.quota_reset_date_utc ?? "",
        quota_reset_date: apiData.quota_reset_date ?? "",
        github_email: email
      };

      const quotaArr = data.quota_snapshots ? Object.values(data.quota_snapshots) : [];
      const premiumQ = quotaArr.find((q) => q.quota_id === "premium_interactions");
      if (premiumQ && !premiumQ.unlimited) {
        this._addSnapshot(premiumQ.remaining, premiumQ.entitlement);
        
        // Update Status Bar
        const percent = ((premiumQ.quota_remaining / premiumQ.entitlement) * 100).toFixed(1);
        let icon = "$(pass)";
        if (premiumQ.remaining < 0) icon = "$(error)";
        else if (premiumQ.quota_remaining / premiumQ.entitlement < 0.2) icon = "$(warning)";
        
        this._statusBarItem.text = `${icon} Copilot: ${percent}%`;
        this._statusBarItem.tooltip = `Remaining: ${premiumQ.remaining} of ${premiumQ.entitlement}`;
      } else {
        this._statusBarItem.text = `$(check) Copilot`;
        this._statusBarItem.tooltip = `Unlimited Premium Interactions`;
      }

      const predicted = this._getWeightedPrediction(data);

      if (this._view) {
        this._view.webview.postMessage({
          type: 'update',
          data,
          language: vscode.workspace.getConfiguration().get("copilot-antigravity.language", "pt-br"),
          history: {
            prediction: predicted,
            totalSnapshots: this._snapshotHistory.length
          }
        });
      }

    } catch (e: any) {
      if (this._view) {
        this._view.webview.postMessage({ type: 'error', error: e.message });
      }
    }
  }

  private _addSnapshot(premiumRemaining: number, premiumEntitlement: number): void {
    if (premiumRemaining < 0) return;
    if (this._snapshotHistory.length > 0 && this._snapshotHistory[0].premium_remaining === premiumRemaining) {
      return; // No change
    }

    const newSnapshot: LocalSnapshot = {
      timestamp: new Date().toISOString(),
      premium_remaining: premiumRemaining,
      premium_entitlement: premiumEntitlement,
    };

    this._snapshotHistory.unshift(newSnapshot);
    if (this._snapshotHistory.length > MAX_SNAPSHOTS) {
      this._snapshotHistory = this._snapshotHistory.slice(0, MAX_SNAPSHOTS);
    }
    this._context.globalState.update(SNAPSHOT_HISTORY_KEY, this._snapshotHistory);
  }

  private _getWeightedPrediction(data: CopilotUserData) {
    if (this._snapshotHistory.length < 2) return null;
    const usageData: { usage: number; timestamp: Date }[] = [];
    
    for (let i = 0; i < this._snapshotHistory.length - 1; i++) {
      const current = this._snapshotHistory[i];
      const previous = this._snapshotHistory[i + 1];
      const currentTime = new Date(current.timestamp);
      const previousTime = new Date(previous.timestamp);
      const hoursDiff = (currentTime.getTime() - previousTime.getTime()) / (1000 * 60 * 60);
      
      if (hoursDiff >= 1 && hoursDiff <= 72) {
        const usage = previous.premium_remaining - current.premium_remaining;
        if (usage > 0) {
          const dailyUsage = (usage / hoursDiff) * 24;
          usageData.push({ usage: dailyUsage, timestamp: currentTime });
        }
      }
    }

    if (usageData.length === 0) return null;
    const predictedDailyUsage = usageData.reduce((sum, d) => sum + d.usage, 0) / usageData.length;
    return Math.round(predictedDailyUsage);
  }

  private _getHtmlForWebview(webview: vscode.Webview) {
    const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "dist", "webview.js"));
    const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "src", "webview", "webview.css"));
    const codiconsUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "node_modules", "@vscode/codicons", "dist", "codicon.css"));

    const nonce = getNonce();

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; font-src ${webview.cspSource}; style-src ${webview.cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
  <link href="${styleUri}" rel="stylesheet">
  <link href="${codiconsUri}" rel="stylesheet">
  <title>Copilot Antigravity Dashboard</title>
</head>
<body>
  <app-sidebar></app-sidebar>
  <script nonce="${nonce}" type="module" src="${scriptUri}"></script>
</body>
</html>`;
  }
}

function getNonce() {
  let text = '';
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  for (let i = 0; i < 32; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length));
  }
  return text;
}
