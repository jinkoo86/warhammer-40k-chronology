function pulseElement(el) {
      if (!el) return;
      el.classList.remove('is-target-pulse');
      void el.offsetWidth;
      el.classList.add('is-target-pulse');
      window.setTimeout(() => el.classList.remove('is-target-pulse'), 1550);
    }

function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

export { escapeHtml, pulseElement };
