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

// contact form: enable submit only when valid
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
}

// page tabs
const navLinks = $$('[data-nav-link]');
const pages = $$('[data-page]');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const target = link.dataset.navPage;

    navLinks.forEach((other) => {
      const on = other === link;
      other.classList.toggle('active', on);
      if (on) {
        other.setAttribute('aria-current', 'page');
      } else {
        other.removeAttribute('aria-current');
      }
    });

    pages.forEach((page) => {
      page.classList.toggle('active', page.dataset.page === target);
    });

    window.scrollTo(0, 0);
  });
});
