import { state } from './state';

type PrimerModule = {
  renderReadingPaths: () => void;
  setShowParallelTracks: (enabled: boolean, opts?: Record<string, unknown>) => void;
};

type TiersModule = {
  renderTierList: () => void;
  syncTiersUrl: (replace?: boolean) => void;
};

let primerMod: PrimerModule | null = null;
let primerPromise: Promise<PrimerModule> | null = null;
let tiersMod: TiersModule | null = null;
let tiersPromise: Promise<TiersModule> | null = null;

function showChunkError(containerId: string, label: string, onRetry: () => void): void {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.textContent = '';
  const box = document.createElement('div');
  box.className = 'ui-panel p-6 text-sm flex flex-wrap items-center justify-between gap-3';
  const msg = document.createElement('span');
  msg.className = 'text-[var(--muted-foreground)]';
  msg.textContent = `Could not load ${label} view. Check your connection and try again.`;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ui-btn-secondary';
  btn.textContent = 'Retry';
  btn.addEventListener('click', onRetry);
  box.appendChild(msg);
  box.appendChild(btn);
  el.appendChild(box);
}

function loadPrimer(): Promise<PrimerModule> {
  if (primerMod) return Promise.resolve(primerMod);
  if (!primerPromise) {
    primerPromise = import('../views/primer')
      .then(m => {
        primerMod = m as unknown as PrimerModule;
        return primerMod;
      })
      .catch(err => {
        primerPromise = null;
        throw err;
      });
  }
  return primerPromise;
}

function loadTiers(): Promise<TiersModule> {
  if (tiersMod) return Promise.resolve(tiersMod);
  if (!tiersPromise) {
    tiersPromise = import('../views/tiers')
      .then(m => {
        tiersMod = m as unknown as TiersModule;
        return tiersMod;
      })
      .catch(err => {
        tiersPromise = null;
        throw err;
      });
  }
  return tiersPromise;
}

export function renderReadingPaths(): void {
  if (primerMod) {
    primerMod.renderReadingPaths();
    return;
  }
  void loadPrimer()
    .then(m => {
      if (state.activeTab === 'primer') m.renderReadingPaths();
    })
    .catch(err => {
      console.error('[W40K] Failed to load Reading Paths chunk:', err);
      if (state.activeTab === 'primer') showChunkError('reading-paths-grid', 'Reading Paths', renderReadingPaths);
    });
}

export function setShowParallelTracks(enabled: boolean, opts?: Record<string, unknown>): void {
  if (primerMod) {
    primerMod.setShowParallelTracks(enabled, opts);
    return;
  }
  void loadPrimer()
    .then(m => m.setShowParallelTracks(enabled, opts))
    .catch(err => console.error('[W40K] Failed to load Reading Paths chunk:', err));
}

export function renderTierList(onReady?: () => void): void {
  if (tiersMod) {
    tiersMod.renderTierList();
    if (onReady) onReady();
    return;
  }
  void loadTiers()
    .then(m => {
      if (state.activeTab === 'tiers') {
        m.renderTierList();
        if (onReady) onReady();
      }
    })
    .catch(err => {
      console.error('[W40K] Failed to load Top Books chunk:', err);
      if (state.activeTab === 'tiers') showChunkError('tier-rows-container', 'Top Books', () => renderTierList(onReady));
    });
}

export function syncTiersUrl(replace?: boolean): void {
  if (tiersMod) {
    tiersMod.syncTiersUrl(replace);
    return;
  }
  void loadTiers()
    .then(m => {
      if (state.activeTab === 'tiers') m.syncTiersUrl(replace);
    })
    .catch(err => console.error('[W40K] Failed to sync tiers URL:', err));
}
