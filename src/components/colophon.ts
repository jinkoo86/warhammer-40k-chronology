export interface ColophonConfig {
  label: string;
  zhLabel: string;
  name: string;
  href: string | null;
  version: string;
  builtWith: string;
  zhBuiltWith: string;
  year: string;
  refId: string;
  repoUrl: string;
  repoLabel: string;
  zhRepoLabel: string;
}

export const COLOPHON_CREDIT: ColophonConfig = {
  label: 'Crafted by',
  zhLabel: '设计与开发',
  name: 'JIN',
  href: null,
  version: 'v0.10',
  builtWith: 'Built with Antigravity',
  zhBuiltWith: '由 Antigravity 辅助构建',
  year: '© 2026',
  refId: '',
  repoUrl: 'https://github.com/jinkoo86/warhammer-40k-chronology',
  repoLabel: 'Source ↗',
  zhRepoLabel: '源码 ↗'
};

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isExternalHref(href: string | null): boolean {
  return typeof href === 'string' && /^https?:\/\//i.test(href.trim());
}

export function buildFooterCreditHtml(isZh: boolean): string {
  const lbl = isZh ? COLOPHON_CREDIT.zhLabel : COLOPHON_CREDIT.label;
  const built = isZh ? COLOPHON_CREDIT.zhBuiltWith : COLOPHON_CREDIT.builtWith;
  const repoLbl = isZh ? COLOPHON_CREDIT.zhRepoLabel : COLOPHON_CREDIT.repoLabel;
  const aria = `${lbl} ${COLOPHON_CREDIT.name}, version ${COLOPHON_CREDIT.version.replace(/^v/i, '')}, ${built}, ${COLOPHON_CREDIT.year.replace(/^©\s*/, '')}`;
  const nameHtml = COLOPHON_CREDIT.href
    ? `<a href="${escapeHtml(COLOPHON_CREDIT.href)}"${isExternalHref(COLOPHON_CREDIT.href) ? ' target="_blank" rel="noopener noreferrer"' : ''} class="site-colophon-name site-colophon-name-link">${escapeHtml(COLOPHON_CREDIT.name)}</a>`
    : `<span class="site-colophon-name">${escapeHtml(COLOPHON_CREDIT.name)}</span>`;
  return `
    <div class="site-colophon-credit" data-component="FooterCredit" aria-label="${escapeHtml(aria)}">
      <div class="site-colophon-credit-row">
        <span class="site-colophon-prefix">${escapeHtml(lbl)}</span>
        ${nameHtml}
        <span class="site-colophon-ver"><span class="site-colophon-dot" aria-hidden="true"></span>${escapeHtml(COLOPHON_CREDIT.version)}</span>
      </div>
      <div class="site-colophon-meta">
        <span>${escapeHtml(built)}</span>
        <span class="site-colophon-sep" aria-hidden="true">·</span>
        <span>${escapeHtml(COLOPHON_CREDIT.year)}</span>
        <span class="site-colophon-sep" aria-hidden="true">·</span>
        <a href="${escapeHtml(COLOPHON_CREDIT.repoUrl)}" target="_blank" rel="noopener noreferrer" class="site-colophon-repo">${escapeHtml(repoLbl)}</a>
      </div>
    </div>
  `.trim();
}

export function renderFooterCredit(isZhFn: () => boolean): void {
  const mount = document.getElementById('footer-credit-mount');
  if (!mount) return;
  mount.innerHTML = buildFooterCreditHtml(isZhFn());
}
