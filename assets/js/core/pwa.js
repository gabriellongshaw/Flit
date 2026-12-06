let toast = null;

const FONT = new URL('../../fonts/ProductSans-Regular.ttf', import.meta.url).href;

const STYLE = `
@font-face{font-family:ProductSansRegular;src:url('${FONT}') format('truetype');font-display:swap}
.flit-update{--bg:#ffffff;--fg:#2a1410;--meta:rgba(42,20,16,.7);--line:#f7dcc7;--soft:#ffe6d2;--soft-hover:#ffd5b8;--accent:#c2410c;--on-accent:#ffffff;--shadow:0 10px 30px rgba(249,115,22,.2),0 2px 8px rgba(42,20,16,.08);position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));z-index:2147483647;box-sizing:border-box;display:flex;align-items:center;gap:14px;width:max-content;max-width:min(92vw,440px);padding:12px 12px 12px 18px;border:1px solid var(--line);border-radius:22px;background:var(--bg);color:var(--fg);box-shadow:var(--shadow);font-family:ProductSansRegular,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;transform:translate(-50%,0);animation:flitUpdateIn .45s cubic-bezier(.34,1.3,.5,1) backwards}
@media (prefers-color-scheme:dark){.flit-update{--bg:#2d1a22;--fg:#ffeadb;--meta:rgba(255,234,219,.6);--line:#4a2a33;--soft:#3a2029;--soft-hover:#4a2a35;--accent:#f97316;--on-accent:#2a1410;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)}}
.flit-update.leaving{pointer-events:none;animation:flitUpdateOut .2s ease both}
.flit-update-text{display:flex;flex-direction:column;gap:2px;min-width:0}
.flit-update-title{font-size:.95rem;font-weight:700;line-height:1.2}
.flit-update-sub{font-size:.8rem;line-height:1.25;color:var(--meta)}
.flit-update-actions{display:flex;gap:6px;flex-shrink:0}
.flit-update button{box-sizing:border-box;min-height:36px;padding:0 16px;border:0;border-radius:999px;font:inherit;font-size:.88rem;font-weight:700;cursor:pointer;touch-action:manipulation;transition:background .2s ease,transform .15s ease}
.flit-update button:active{transform:scale(.97)}
.flit-update-apply{background:var(--accent);color:var(--on-accent)}
.flit-update-apply:disabled{opacity:.7;cursor:default}
.flit-update-later{background:var(--soft);color:var(--fg)}
.flit-update-later:hover{background:var(--soft-hover)}
@keyframes flitUpdateIn{from{opacity:0;transform:translate(-50%,16px) scale(.94)}to{opacity:1;transform:translate(-50%,0) scale(1)}}
@keyframes flitUpdateOut{from{opacity:1;transform:translate(-50%,0) scale(1)}to{opacity:0;transform:translate(-50%,12px) scale(.94)}}
@media (prefers-reduced-motion:reduce){.flit-update,.flit-update.leaving{animation:none}.flit-update button{transition:none}}
@media (max-width:380px){.flit-update{flex-direction:column;align-items:stretch;gap:10px;padding:14px}.flit-update-actions button{flex:1}}
`;

const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

function showUpdate(worker) {
  if (toast || !document.body || window.top !== window.self) return;
  const style = document.createElement('style');
  style.textContent = STYLE;
  toast = make('div', 'flit-update');
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  const text = make('div', 'flit-update-text');
  text.append(make('span', 'flit-update-title', 'Update available'), make('span', 'flit-update-sub', 'Reload to get the latest version.'));
  const apply = make('button', 'flit-update-apply', 'Reload');
  apply.type = 'button';
  apply.addEventListener('click', () => {
    apply.disabled = true;
    apply.textContent = 'Updating\u2026';
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
    worker.postMessage({ type: 'SKIP_WAITING' });
  });
  const dismiss = make('button', 'flit-update-later', 'Later');
  dismiss.type = 'button';
  dismiss.setAttribute('aria-label', 'Dismiss update notice');
  dismiss.addEventListener('click', () => {
    const node = toast;
    node.classList.add('leaving');
    const done = () => {
      node.remove();
      style.remove();
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) done();
    else setTimeout(done, 200);
  });
  toast.append(text, make('div', 'flit-update-actions'));
  toast.lastChild.append(apply, dismiss);
  document.head.append(style);
  document.body.append(toast);
}

function watch(reg) {
  const check = worker => {
    if (worker && worker.state === 'installed' && navigator.serviceWorker.controller) showUpdate(worker);
  };
  check(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const worker = reg.installing;
    if (worker) worker.addEventListener('statechange', () => check(worker));
  });
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const go = () =>
    navigator.serviceWorker
      .register(new URL('../../../sw.js', import.meta.url), { updateViaCache: 'none' })
      .then(watch)
      .catch(() => {});
  if (document.readyState === 'complete') go();
  else window.addEventListener('load', go, { once: true });
}

registerServiceWorker();