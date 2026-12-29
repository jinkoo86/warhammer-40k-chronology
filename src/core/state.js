const ALL_FORMATS = ['Novel', 'Anthology', 'Novella', 'Short Story'];

const state = {
      activeTab: 'start',
      startGoal: 'first', // 'first' | 'm42' | '30k' | 'overview'
      startMode: 'vibe', // 'faction' | 'vibe' (Vibe default on bare / for zero-lore beginners)
      startPick: 'detective-noir',
      startFactionPick: 'main-galaxy',
      startVibePick: 'detective-noir',
      startCat: 'imperium',
      startShowClassic: false,
      storeRegion: 'us',
      startSearch: '',
      startIncludeLineage: false,
      tableSubTab: 'books',
      navOriginStack: [],
      tableAuthorName: null,
      tableAuthorPrevSub: 'authors',
      tableAuthorFilter: null,
      tableAuthorFilterNotice: null,
      tableSeriesFilter: null,
      tableParallelFilter: 'all',
      showParallelTracks: false,
      primerParallelCategory: 'all',
      primerSpineMode: 'setting',
      primerFactionFilter: 'all',
      primerBraidEvent: 'all',
      primer30kMode: 'spine',
      primer30kEvent: 'all',
      primer30kFaction: 'all',
      primerPathFilter: 'all',
      tableAuthorSearch: '',
      tableAuthorFormat: 'all',
      tableAuthorCoreOnly: false,
      tableAuthorSortKey: 'order',
      tableAuthorSortDir: 'asc',
      tableGwFilter: 'all',
      omniGwFilter: 'all', // 'books' | 'authors'
      authorStatusFilter: 'all', // 'all' | 'active' | 'quiet' | 'legacy' | 'legacy_quiet'
      authorCoreOnly: false,
      authorSearchQuery: '',
      authorSortKey: 'total', // 'name' | 'status' | 'maxYear' | 'core' | 'total'
      authorSortDir: 'desc',
      authorLaneTier: 'active',
      authorLaneSearch: '',
      authorGuideOpen: false, // session UI only, never persisted in URL params
      lang: 'en',
      search: '',
      eraScope: '40k', // '40k' (default M41-M42) | '30k' (M30-M31 prequel) | 'all'
      subEra30k: 'all', // 'all' | 'crusade' | 'early_heresy' | 'mid_heresy' | 'siege' | 'scouring'
      era: 'all',
      track: 'all',
      format: 'all',
      formats: new Set(ALL_FORMATS),
      scopeMode: 'core', // 'essential' (~29) | 'core' (Main & Starters, 129) | 'all' (355)
      autoExpandedNotice: null, // { kind: 'book'|'path'|'omni'|'faction', id, scope }
      pathTargetId: null,
      pathDepth: 'full', // 'full' | 'direct'
      pathIncludeContext: true,
      pathCoreOnly: true,
      pathRevealedSpoilers: new Set(),
      pathNotice: null,
      cueFilter: 'all',
      catalogSort: 'chronological',
      tierMode: 'tiers', // 'tiers' | 'ranked'
      rankedSearch: '',
      rankedBand: 'all', // 'all' | 'acclaimed' | 'starter' | 'ia'
      rankedSort: 'rank', // 'rank' | 'newest' | 'chrono'
      iaGuideOpen: false,
      tierRealm: 'all',
      tier40kEras: new Set(['era3', 'era4', 'era5', 'era6', 'era7']),
      tierGwFilter: 'all',
      tierType: 'all',
      tierTrack: 'all',
      tierBeginnerOnly: false,
      selectedMapLocId: null,
      selectedMapLocIds: [],
      mapMultiSelectMode: false,
      planetDrawerTab: 'overview',
      planetBackId: null,
      mapShowAllBooks: false,
      mapTimelineEra: 'era6',
      mapTimelineMode: 'only',
      mapPanelTab: 'worlds', // 'worlds' | 'visiting'
      mapVisitingGroupBy: 'planet', // 'planet' | 'faction'
      mapVisitingScope: 'timeline', // 'timeline' | 'all'
      mapVisitingSearch: '',
      mapSegmentum: 'all', // 'all' | 'solar' | 'obscurus' | 'pacificus' | 'tempestus' | 'ultima' | 'other'
      mapDirGroupBy: 'segmentum', // 'segmentum' | 'count'
      mapZoom: 1,
      mapPanX: 0,
      mapPanY: 0,
      showMapLabels: true,
      shiftsCategory: 'all',
      shiftsCanonFilter: 'all',
      shiftsMode: 'chain',
      spoilerShield: true,
      revealedSpoilers: new Set(),
      powerGroupFilter: 'all',
      powerStatusFilter: 'all',
      starterMode: 'faction',
      factionGuideCategory: 'loyalist',
      factionGuideSearch: '',
      selectedFactionGuideId: null,
      activeFactionGuideId: null,
      activeVibeGlowId: null,
      factionBackId: null,
      factionShowAllBooks: false,
      showConnections: true,
      showSequel: true,
      showLore: true,
      showOmniLinks: true,
      layoutMode: 'vertical',
      theme: null,
      entryOnly: false,
      selectedId: null,
      drawerOpen: false,
      focusedGraphId: null,
      activePathId: null,
      pinnedOmniId: null,
      hoveredOmniId: null,
      hoveredBookId: null,
      zoom: 1,
      sortKey: 'order',
      sortDir: 'asc'
    };

export { ALL_FORMATS, state };
