import './styles/tokens.css';
import './styles/main.css';
import { init } from './app/init';
import { ensureMajorShiftsLoaded } from './core/catalog';
import { isZh, populateMajorShiftBookIndex } from './core/i18n';
import { switchTab, updateAllViews } from './core/shell';
import { renderFooterCredit } from './components/colophon';
import { state } from './core/state';

document.addEventListener('click', (ev) => {
  const target = ev.target as Element | null;
  const btn = target && target.closest ? target.closest('[data-nav-tab]') : null;
  if (!btn) return;
  const tab = btn.getAttribute('data-nav-tab');
  if (tab) switchTab(tab);
});

function boot() {
  init();
  renderFooterCredit(() => isZh());

  // Pre-warm lazy majorShifts.json chunk cleanly after first paint so badges populate without blocking boot
  const warmShifts = () => {
    ensureMajorShiftsLoaded().then((data) => {
      populateMajorShiftBookIndex(data);
      if (state.activeTab === 'graph' || state.activeTab === 'table' || state.activeTab === 'shifts') {
        updateAllViews();
      }
    });
  };
  const idle = (globalThis as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback;
  if (typeof idle === 'function') {
    idle(warmShifts, { timeout: 1500 });
  } else {
    globalThis.setTimeout(warmShifts, 800);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
