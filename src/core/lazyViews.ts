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

function loadPrimer(): Promise<PrimerModule> {
  if (primerMod) return Promise.resolve(primerMod);
  if (!primerPromise) {
    primerPromise = import('../views/primer').then(m => {
      primerMod = m as unknown as PrimerModule;
      return primerMod;
    });
  }
  return primerPromise;
}

function loadTiers(): Promise<TiersModule> {
  if (tiersMod) return Promise.resolve(tiersMod);
  if (!tiersPromise) {
    tiersPromise = import('../views/tiers').then(m => {
      tiersMod = m as unknown as TiersModule;
      return tiersMod;
    });
  }
  return tiersPromise;
}

export function renderReadingPaths(): void {
  if (primerMod) {
    primerMod.renderReadingPaths();
    return;
  }
  void loadPrimer().then(m => m.renderReadingPaths());
}

export function setShowParallelTracks(enabled: boolean, opts?: Record<string, unknown>): void {
  if (primerMod) {
    primerMod.setShowParallelTracks(enabled, opts);
    return;
  }
  void loadPrimer().then(m => m.setShowParallelTracks(enabled, opts));
}

export function renderTierList(): void {
  if (tiersMod) {
    tiersMod.renderTierList();
    return;
  }
  void loadTiers().then(m => m.renderTierList());
}

export function syncTiersUrl(replace?: boolean): void {
  if (tiersMod) {
    tiersMod.syncTiersUrl(replace);
    return;
  }
  void loadTiers().then(m => m.syncTiersUrl(replace));
}
