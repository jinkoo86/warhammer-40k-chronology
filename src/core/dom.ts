export function pulseElement(el: Element | null | undefined): void {
  if (!el) return;
  el.classList.remove('is-target-pulse');
  void (el as HTMLElement).offsetWidth;
  el.classList.add('is-target-pulse');
  window.setTimeout(() => el.classList.remove('is-target-pulse'), 1550);
}

export function escapeHtml(str: unknown): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
