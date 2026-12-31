'use strict';

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// sidebar toggle (mobile)
const sidebar = $('[data-sidebar]');
const sidebarBtn = $('[data-sidebar-btn]');

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener('click', () => {
    const open = sidebar.classList.toggle('active');
    sidebarBtn.setAttribute('aria-expanded', String(open));
  });
}

// portfolio filters
const filterBtns = $$('[data-filter-btn]');
const filterItems = $$('[data-filter-item]');

const filterFunc = function (selectedValue) {
  filterItems.forEach((item) => {
    const match = selectedValue === 'all' || item.dataset.category === selectedValue;
    item.classList.toggle('active', match);
  });
};

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((other) => {
      const on = other === btn;
      other.classList.toggle('active', on);
      other.setAttribute('aria-pressed', String(on));
    });
    filterFunc(btn.dataset.filterValue);
  });
});

// contact form: enable submit when valid & open pre-filled mailto
const form = $('[data-form]');
const formInputs = $$('[data-form-input]');
const formBtn = $('[data-form-btn]');

if (form && formBtn) {
  const syncForm = () => {
    if (form.checkValidity()) {
      formBtn.removeAttribute('disabled');
    } else {
      formBtn.setAttribute('disabled', '');
    }
  };

  formInputs.forEach((input) => input.addEventListener('input', syncForm));
  syncForm();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) return;

    const name = ($('#contact-name', form)?.value || '').trim();
    const email = ($('#contact-email', form)?.value || '').trim();
    const message = ($('#contact-message', form)?.value || '').trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:eurickramiro.ospinovelasquez@gmail.com?subject=${subject}&body=${body}`;
  });
}

// copy email button
const copyBtn = $('[data-copy-email]');

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = email;
      tmp.setAttribute('readonly', '');
      tmp.style.position = 'absolute';
      tmp.style.left = '-9999px';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    }

    const copiedLabel = (typeof I18n !== 'undefined' && I18n.t('contact.copiedBtn')) || 'Copied';
    const defaultLabel = (typeof I18n !== 'undefined' && I18n.t('contact.copyBtn')) || 'Copy email';
    copyBtn.textContent = copiedLabel;
    copyBtn.classList.add('is-copied');

    window.setTimeout(() => {
      copyBtn.textContent = defaultLabel;
      copyBtn.classList.remove('is-copied');
    }, 1800);
  });
}

// page tabs + hash routing
const navLinks = $$('[data-nav-link]');
const pages = $$('[data-page]');
const validPages = new Set(pages.map((p) => p.dataset.page));

const activatePage = (target, { updateHash = true, scrollTop = true } = {}) => {
  if (!validPages.has(target)) return;

  navLinks.forEach((link) => {
    const on = link.dataset.navPage === target;
    link.classList.toggle('active', on);
    if (on) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  pages.forEach((page) => {
    page.classList.toggle('active', page.dataset.page === target);
  });

  if (updateHash && window.location.hash !== `#${target}`) {
    history.pushState(null, '', `#${target}`);
  }

  if (scrollTop) {
    window.scrollTo(0, 0);
  }
};

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    activatePage(link.dataset.navPage);
  });
});

$$('[data-goto-page]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    const target = trigger.dataset.gotoPage;
    if (validPages.has(target)) {
      event.preventDefault();
      activatePage(target);
    }
  });
});

const syncFromHash = () => {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (validPages.has(hash)) {
    activatePage(hash, { updateHash: false, scrollTop: false });
  }
};

window.addEventListener('hashchange', syncFromHash);
syncFromHash();
