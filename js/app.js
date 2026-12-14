/* =====================================================================
   ePay UUM — Redesigned prototype: shared behaviour for every page
   - keeps what the user typed while they move between pages
   - inline validation (IC/MyKad, passport, email, amount, phone ...)
   - stepper, summary panel, review, CAPTCHA, tax relief pop-up
   Nothing is sent to any server. Data stays in this browser tab only.
   ===================================================================== */
(function () {
  'use strict';

  var D = window.EPAY_DATA;
  var KEY = 'epayRedesign.v1';
  var STEP_PAGES = ['payment-info.html', 'payer-info.html', 'confirmation.html', 'submission.html'];

  /* ---------------- Icons (inline SVG sprite, no internet needed) ---------------- */
  var ICONS = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    bank: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
    grad: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    'user-plus': '<circle cx="10" cy="8" r="4"/><path d="M2 21a8 8 0 0 1 13.3-6"/><path d="M19 15v6"/><path d="M16 18h6"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8"/><path d="M22 21a7 7 0 0 0-4-6.3"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 8h8"/><path d="M8 12h8"/><path d="M8 16h5"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    idcard: '<rect width="20" height="16" x="2" y="4" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16a3 3 0 0 1 6 0"/><path d="M14 10h5M14 14h3"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'
  };

  function injectSprite() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">';
    Object.keys(ICONS).forEach(function (k) {
      s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + '</symbol>';
    });
    s += '</svg>';
    var holder = document.createElement('div');
    holder.innerHTML = s;
    document.body.insertBefore(holder.firstChild, document.body.firstChild);
  }
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }

  /* ---------------- State kept between pages ----------------
     sessionStorage, plus window.name as a fallback for browsers that give
     every local file its own storage (e.g. Firefox opening file://).     */
  var Store = {
    read: function () {
      var a = null, b = null;
      try { a = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { a = null; }
      try { if (window.name.indexOf(KEY + '=') === 0) b = JSON.parse(window.name.slice(KEY.length + 1)); } catch (e) { b = null; }
      var s = (a && b) ? ((a.t || 0) >= (b.t || 0) ? a : b) : (a || b);
      return s || { t: 0 };
    },
    write: function (s) {
      s.t = Date.now();
      var raw = JSON.stringify(s);
      try { sessionStorage.setItem(KEY, raw); } catch (e) { /* storage blocked */ }
      try { window.name = KEY + '=' + raw; } catch (e) { /* ignore */ }
    },
    clear: function (keepHistory) {
      var h = keepHistory ? state.history : null;
      state = {};
      if (h) state.history = h;
      Store.write(state);
    }
  };
  var state = Store.read();
  function save() { Store.write(state); renderSummary(); }

  /* ---------------- Small helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) {
    n = Number(n) || 0;
    return 'RM ' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function amountValue(v) {
    v = String(v || '').replace(/,/g, '').trim();
    return /^\d+(\.\d{1,2})?$/.test(v) ? parseFloat(v) : NaN;
  }
  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }
  function getCat(code) {
    for (var i = 0; i < D.categories.length; i++) if (D.categories[i].code === code) return D.categories[i];
    return null;
  }
  function payerTypeInfo(v) {
    for (var i = 0; i < D.payerTypes.length; i++) if (D.payerTypes[i].value === v) return D.payerTypes[i];
    return null;
  }
  function getPath(obj, path) {
    var p = path.split('.'), o = obj;
    for (var i = 0; i < p.length; i++) { if (o == null) return undefined; o = o[p[i]]; }
    return o;
  }
  function setPath(obj, path, val) {
    var p = path.split('.'), o = obj;
    for (var i = 0; i < p.length - 1; i++) {
      if (typeof o[p[i]] !== 'object' || o[p[i]] === null) o[p[i]] = {};
      o = o[p[i]];
    }
    o[p[p.length - 1]] = val;
  }
  function go(url) { window.location.href = url; }

  /* ---------------- IC / passport checks ---------------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function checkMyKad(raw) {
    var v = String(raw || '').replace(/[\s-]/g, '');
    if (!v) return { msg: '' };
    if (!/^\d+$/.test(v)) {
      return { msg: 'A MyKad number has digits only (dashes are optional). If this is a passport number, choose "Passport" above.' };
    }
    if (v.length !== 12) {
      return { msg: 'A MyKad number has 12 digits. You entered ' + v.length + ' digit' + (v.length === 1 ? '' : 's') + '.' };
    }
    var yy = +v.substr(0, 2), mm = +v.substr(2, 2), dd = +v.substr(4, 2), pb = v.substr(6, 2);
    var today = new Date();
    var year = (yy > today.getFullYear() % 100 ? 1900 : 2000) + yy;
    if (mm < 1 || mm > 12) {
      return { msg: 'The first 6 digits must be a birth date (YYMMDD). "' + v.substr(2, 2) + '" is not a valid month.' };
    }
    var daysInMonth = new Date(year, mm, 0).getDate();
    if (dd < 1 || dd > daysInMonth) {
      return { msg: 'The first 6 digits must be a birth date (YYMMDD). Day "' + v.substr(4, 2) + '" does not exist in ' + MONTHS[mm - 1] + ' ' + year + '.' };
    }
    if (new Date(year, mm - 1, dd) > today) {
      return { msg: 'The birth date in this number (' + dd + ' ' + MONTHS[mm - 1] + ' ' + year + ') is in the future. Check the first 6 digits.' };
    }
    if (D.invalidPlaceCodes.indexOf(pb) !== -1) {
      return { msg: 'Digits 7–8 ("' + pb + '") are not a valid place-of-birth code. Check the number on the MyKad.' };
    }
    return {
      msg: '',
      formatted: v.substr(0, 6) + '-' + v.substr(6, 2) + '-' + v.substr(8),
      ok: 'Valid MyKad format · birth date ' + (dd < 10 ? '0' : '') + dd + ' ' + MONTHS[mm - 1] + ' ' + year
    };
  }
  function checkPassport(raw) {
    var v = String(raw || '').replace(/\s/g, '').toUpperCase();
    if (!v) return { msg: '' };
    if (!/^[A-Z0-9]+$/.test(v)) return { msg: 'A passport number has letters and digits only — no spaces or symbols.' };
    if (v.length < 6 || v.length > 15) return { msg: 'A passport number is usually 6 to 15 characters. You entered ' + v.length + '.' };
    if (!/\d/.test(v)) return { msg: 'A passport number contains at least one digit. Check the number on the passport.' };
    if (/^\d{12}$/.test(v)) return { msg: 'This looks like a 12-digit MyKad number. If it is, choose "MyKad" above.' };
    return { msg: '', formatted: v, ok: 'Passport number format accepted' };
  }
  function idTypeOf(el) {
    var group = el.getAttribute('data-idtype');
    var r = group ? $('input[name="' + group + '"]:checked') : null;
    return r ? r.value : 'MYKAD';
  }
  function checkId(el) {
    return idTypeOf(el) === 'PASSPORT' ? checkPassport(el.value) : checkMyKad(el.value);
  }

  /* ---------------- Validation rules ---------------- */
  var RULES = {
    required: function (v, el) {
      return String(v).trim() ? '' : (el.getAttribute('data-msg-required') || 'This field is required.');
    },
    name: function (v) {
      v = v.trim();
      if (!v) return '';
      if (v.length < 2) return 'Enter the full name.';
      if (/\d{6,}/.test(v.replace(/[\s-]/g, ''))) return 'This looks like a number. Type the name here — the IC/Passport No. has its own field.';
      return '';
    },
    email: function (v) {
      v = v.trim();
      if (!v) return '';
      return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v) ? '' : 'Enter a full email address, for example name@example.com.';
    },
    idno: function (v, el) { return checkId(el).msg; },
    amount: function (v) {
      v = v.replace(/,/g, '').trim();
      if (!v) return '';
      if (!/^\d+(\.\d{1,2})?$/.test(v)) return 'Enter numbers only, with up to 2 decimal places (for example 50.00).';
      if (parseFloat(v) <= 0) return 'The amount must be more than RM 0.00.';
      return '';
    },
    phone: function (v) {
      v = v.replace(/[\s-]/g, '');
      if (!v) return '';
      return /^\+?\d{9,15}$/.test(v) ? '' : 'Enter digits only, for example 0123456789.';
    },
    postcode: function (v) {
      v = v.trim();
      if (!v) return '';
      var c = $('#country') ? $('#country').value : '';
      if ((c === 'Malaysia' || c === '') && !/^\d{5}$/.test(v)) {
        return 'A Malaysian postcode has 5 digits (for example 06010). For an address outside Malaysia, choose the country first.';
      }
      return '';
    },
    state: function (v) {
      v = v.trim();
      if (!v) return '';
      return stateCanonical(v) ? '' : 'Choose a state from the list. Start typing, for example "Kedah".';
    },
    addrgroup: function (v, el) {
      if (v.trim() || !addressStarted()) return '';
      return 'Required to complete the address (or leave the whole address blank).';
    },
    country: function (v) {
      v = v.trim();
      if (!v) return '';
      return countryCanonical(v) ? '' : 'Choose a country from the list. Start typing, for example "Malaysia".';
    },
    staffno: function (v) {
      v = v.trim();
      if (!v) return '';
      return /^[A-Za-z0-9\/-]{3,15}$/.test(v) ? '' : 'Use letters and digits only, for example 123456.';
    },
    captcha: function (v) {
      v = v.trim().toUpperCase();
      if (!v) return '';
      return v === captchaText ? '' : 'The characters do not match the image. Try again, or press the refresh button for a new image.';
    }
  };

  function countryCanonical(v) {
    var q = String(v || '').trim().toLowerCase();
    if (!q) return '';
    for (var i = 0; i < D.countries.length; i++) if (D.countries[i].toLowerCase() === q) return D.countries[i];
    return D.countryAliases[q] || '';
  }

  /* Type-ahead box: type a few letters, pick from a short list (no long scrolling) */
  function stateCanonical(v) {
    var q = String(v || '').trim().toLowerCase();
    if (!q) return '';
    for (var i = 0; i < D.states.length; i++) if (D.states[i].toLowerCase() === q) return D.states[i];
    return D.stateAliases[q] || '';
  }
  function initCombobox(input, items, canonical, aliases, emptyText) {
    var list = document.getElementById(input.getAttribute('aria-controls'));
    var shown = [], active = -1;
    function filter(q) {
      q = q.trim().toLowerCase();
      if (!q) return items.slice();
      var starts = [], has = [];
      items.forEach(function (it) {
        var l = it.toLowerCase();
        if (l.indexOf(q) === 0) starts.push(it); else if (l.indexOf(q) !== -1) has.push(it);
      });
      var alias = aliases[q];
      if (alias && starts.indexOf(alias) === -1) starts.unshift(alias);
      return starts.concat(has);
    }
    function mark(it) {
      var q = input.value.trim(), i = q ? it.toLowerCase().indexOf(q.toLowerCase()) : -1;
      if (i < 0) return esc(it);
      return esc(it.slice(0, i)) + '<mark>' + esc(it.slice(i, i + q.length)) + '</mark>' + esc(it.slice(i + q.length));
    }
    function render() {
      shown = filter(input.value);
      list.innerHTML = shown.length ? shown.map(function (it, i) {
        return '<li role="option" id="' + list.id + '-' + i + '" data-value="' + esc(it) + '"' +
          (i === active ? ' class="is-active" aria-selected="true"' : ' aria-selected="false"') + '>' + mark(it) + '</li>';
      }).join('') : '<li class="combo-empty">' + esc(emptyText) + '</li>';
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      // open upwards when there is not enough room below the box
      var r = input.getBoundingClientRect();
      list.classList.toggle('up', window.innerHeight - r.bottom < 250 && r.top > 250);
    }
    function close() {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
    }
    function choose(v) {
      setValue(input, v);
      close();
      input.dispatchEvent(new Event('change', { bubbles: true }));
      validateField(input);
    }
    function move(d) {
      if (list.hidden) render();
      if (!shown.length) return;
      active = (active + d + shown.length) % shown.length;
      render();
      var el = document.getElementById(list.id + '-' + active);
      if (el) { input.setAttribute('aria-activedescendant', el.id); el.scrollIntoView({ block: 'nearest' }); }
    }
    input.addEventListener('focus', function () { active = -1; render(); });
    input.addEventListener('input', function () { active = -1; render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter' && !list.hidden && (active >= 0 || shown.length === 1)) { e.preventDefault(); choose(shown[active >= 0 ? active : 0]); }
      else if (e.key === 'Escape') { close(); }
      else if (e.key === 'Tab' && !list.hidden && active >= 0) { choose(shown[active]); }
    });
    list.addEventListener('mousedown', function (e) {
      var li = e.target.closest('li[data-value]');
      if (li) { e.preventDefault(); choose(li.getAttribute('data-value')); }
    });
    input.addEventListener('blur', function () {
      setTimeout(function () {
        close();
        var c = canonical(input.value);
        if (c && c !== input.value) { setValue(input, c); input.dispatchEvent(new Event('change', { bubbles: true })); validateField(input); }
      }, 120);
    });
  }

  // Address is all-or-nothing: once any part is typed, the main parts are required
  var ADDR_IDS = ['addr1', 'addr2', 'postcode', 'city', 'state', 'country'];
  function addressStarted() {
    return ADDR_IDS.some(function (id) { var el = document.getElementById(id); return el && el.value.trim() !== ''; });
  }
  function wireAddressGroup() {
    var sec = $('#address-section');
    if (!sec) return;
    function update() {
      var on = addressStarted();
      $$('.addr-req', sec).forEach(function (b) { b.hidden = !on; });
      $('#address-badge').textContent = on ? 'Complete all fields' : ($('#tax-callout').hidden ? 'Optional' : 'Needed for tax relief');
      $('#address-badge').className = on ? 'req' : 'opt';
      // clear or refresh any address error as soon as the group changes
      $$('[data-rules~="addrgroup"]', sec).forEach(function (el) {
        if (fieldOf(el).classList.contains('has-error')) validateField(el);
      });
    }
    ['input', 'change'].forEach(function (t) { sec.addEventListener(t, function () { setTimeout(update, 0); }); });
    update();
  }

  function fieldOf(el) { return el.closest('.field') || el.parentNode; }
  function isShown(el) { return !el.closest('[hidden]'); }
  function valueOf(el) { return el.type === 'checkbox' ? (el.checked ? 'yes' : '') : (el.value || ''); }

  function errorEl(el) {
    var id = el.id + '-error';
    var e = document.getElementById(id);
    if (!e) {
      e = document.createElement('p');
      e.id = id;
      e.className = 'error-msg';
      e.hidden = true;
      fieldOf(el).appendChild(e);
      var d = el.getAttribute('aria-describedby');
      el.setAttribute('aria-describedby', (d ? d + ' ' : '') + id);
    }
    return e;
  }
  function okEl(el) {
    var id = el.id + '-ok';
    var e = document.getElementById(id);
    if (!e) {
      e = document.createElement('p');
      e.id = id;
      e.className = 'ok-msg';
      e.hidden = true;
      fieldOf(el).appendChild(e);
    }
    return e;
  }

  function showResult(el, msg) {
    var f = fieldOf(el), err = errorEl(el);
    var rules = el.getAttribute('data-rules') || '';
    if (msg) {
      f.classList.add('has-error');
      f.classList.remove('is-valid');
      el.setAttribute('aria-invalid', 'true');
      err.innerHTML = icon('alert') + '<span>' + esc(msg) + '</span>';
      err.hidden = false;
      if (/\bidno\b/.test(rules)) okEl(el).hidden = true;
    } else {
      f.classList.remove('has-error');
      el.removeAttribute('aria-invalid');
      err.hidden = true;
      err.innerHTML = '';
      var filled = valueOf(el).trim() !== '';
      f.classList.toggle('is-valid', filled && /\b(idno|email|amount|phone|postcode)\b/.test(rules));
      if (/\bidno\b/.test(rules)) {
        var res = checkId(el), ok = okEl(el);
        if (filled && res.ok) { ok.innerHTML = icon('check') + '<span>' + esc(res.ok) + '</span>'; ok.hidden = false; }
        else ok.hidden = true;
      }
    }
  }

  function validateField(el, show) {
    if (!isShown(el) || el.disabled) {
      if (document.getElementById(el.id + '-error')) showResult(el, '');
      return '';
    }
    var rules = (el.getAttribute('data-rules') || '').split(/\s+/).filter(Boolean);
    var v = valueOf(el), msg = '';
    for (var i = 0; i < rules.length && !msg; i++) {
      var r = RULES[rules[i]];
      if (r) msg = r(v, el);
    }
    if (show !== false) showResult(el, msg);
    return msg;
  }

  function labelText(el) {
    var l = el.id ? $('label[for="' + el.id + '"]') : null;
    if (l && l.getAttribute('data-short')) return l.getAttribute('data-short');
    var t = l ? $('.label-text', l) : null;
    return (t ? t.textContent : (l ? l.textContent : el.getAttribute('aria-label') || '')).trim();
  }

  function wireLive(root) {
    ['input', 'change', 'focusout'].forEach(function (t) {
      root.addEventListener(t, function () { setTimeout(refreshSummary, 0); });
    });
    $$('[data-rules]', root).forEach(function (el) {
      el.addEventListener('blur', function () {
        if (valueOf(el).trim() || el.dataset.touched) { el.dataset.touched = '1'; validateField(el); }
      });
      el.addEventListener('input', function () {
        if (fieldOf(el).classList.contains('has-error')) validateField(el);
      });
      el.addEventListener('change', function () {
        if (el.tagName === 'SELECT' || el.type === 'checkbox') { el.dataset.touched = '1'; validateField(el); }
      });
    });
  }

  function validateAll(root) {
    var errs = [];
    $$('[data-rules]', root).forEach(function (el) {
      el.dataset.touched = '1';
      var m = validateField(el);
      if (m) errs.push({ el: el, msg: m });
    });
    var box = $('#error-summary');
    if (!errs.length) { if (box) box.hidden = true; return true; }
    if (box) {
      renderErrorSummary(box, errs);
      box.scrollIntoView({ block: 'start' });
      box.focus({ preventScroll: true });
    } else {
      errs[0].el.focus();
    }
    return false;
  }

  function renderErrorSummary(box, errs) {
    box.innerHTML = '<h2>' + icon('alert') + '<span>' +
      (errs.length === 1 ? 'Please fix 1 problem before you continue' : 'Please fix ' + errs.length + ' problems before you continue') +
      '</span></h2><ul>' + errs.map(function (e) {
        return '<li><a href="#' + e.el.id + '">' + esc(labelText(e.el)) + ' — ' + esc(e.msg) + '</a></li>';
      }).join('') + '</ul>';
    box.hidden = false;
    $$('a', box).forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var t = document.getElementById(a.getAttribute('href').slice(1));
        if (t) { t.scrollIntoView({ block: 'center' }); t.focus({ preventScroll: true }); }
      });
    });
  }
  // keeps the error summary in step with the fields as the user fixes them
  function refreshSummary() {
    var box = $('#error-summary');
    if (!box || box.hidden) return;
    var errs = $$('[data-rules]').filter(function (el) {
      return isShown(el) && fieldOf(el).classList.contains('has-error');
    }).map(function (el) {
      var e = document.getElementById(el.id + '-error');
      return { el: el, msg: e ? e.textContent : '' };
    });
    if (!errs.length) { box.hidden = true; return; }
    renderErrorSummary(box, errs);
  }

  /* ---------------- Two-way binding between form fields and state ---------------- */
  function bindForm(root) {
    var els = $$('[data-bind]', root);
    els.forEach(function (el) {
      var path = el.getAttribute('data-bind');
      var v = getPath(state, path);
      if (el.type === 'radio') { if (v !== undefined && v !== null) el.checked = (el.value === v); }
      else if (el.type === 'checkbox') { if (v !== undefined) el.checked = !!v; }
      else if (v !== undefined && v !== null) el.value = v;
      var handler = function () {
        if (el.type === 'radio' && !el.checked) return;
        setPath(state, path, el.type === 'checkbox' ? el.checked : el.value);
        save();
      };
      el.addEventListener('input', handler);
      el.addEventListener('change', handler);
    });
    syncAll(root);
  }
  function syncAll(root) {
    $$('[data-bind]', root).forEach(function (el) {
      if (el.type === 'radio' && !el.checked) return;
      setPath(state, el.getAttribute('data-bind'), el.type === 'checkbox' ? el.checked : el.value);
    });
    save();
  }
  function setValue(el, v) {
    el.value = v;
    if (el.hasAttribute('data-bind')) { setPath(state, el.getAttribute('data-bind'), v); save(); }
  }

  /* ---------------- Stepper + summary panel ---------------- */
  function initStepper(cur) {
    $$('.stepper .step').forEach(function (li) {
      var n = +li.getAttribute('data-step');
      var dot = $('.step-dot', li), st = $('.step-state', li), lab = $('.step-label', li);
      if (n < cur) {
        li.classList.add('is-done');
        dot.innerHTML = icon('check', 'icon-sm');
        st.textContent = 'Completed';
        var a = document.createElement('a');
        a.href = STEP_PAGES[n - 1];
        a.setAttribute('aria-label', 'Step ' + n + ', ' + lab.textContent + ', completed. Go back to this step.');
        while (li.firstChild) a.appendChild(li.firstChild);
        li.appendChild(a);
      } else if (n === cur) {
        li.classList.add('is-current');
        li.setAttribute('aria-current', 'step');
        st.textContent = 'Current step';
      } else {
        st.textContent = 'Upcoming';
      }
    });
    makeStepperSticky();
  }

  // The stepper stays at the top of the screen while the user scrolls, so the
  // flow (done / current / upcoming) is always visible.
  function makeStepperSticky() {
    var bar = $('.stepper');
    if (!bar) return;
    var root = document.documentElement;
    function setHeight() {
      var h = bar.offsetHeight;
      root.style.setProperty('--stepper-h', h + 'px');
      root.style.scrollPaddingTop = (h + 20) + 'px';   // focused fields and errors never hide under the bar
    }
    setHeight();
    window.addEventListener('resize', setHeight);
    var sentinel = document.createElement('div');
    sentinel.className = 'stepper-sentinel';
    sentinel.setAttribute('aria-hidden', 'true');
    bar.parentNode.insertBefore(sentinel, bar);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        bar.classList.toggle('is-stuck', !entries[0].isIntersecting);
      }).observe(sentinel);
    }
  }

  function roleBadge(v) {
    var t = payerTypeInfo(v);
    return t ? '<span class="role-badge tone-' + t.tone + '">' + icon(t.icon, 'icon-sm') + esc(t.role) + '</span>' : '';
  }
  function renderSummary() {
    var box = $('#summary-body');
    if (!box) return;
    var cat = getCat(state.category) || {};
    var pay = state.pay || {}, payer = state.payer || {}, tp = state.tp || {};
    function rows(list) {
      var items = list.filter(function (r) { return r[1]; });
      return items.length ? '<dl class="summary-list">' + items.map(function (r) {
        return '<div><dt>' + esc(r[0]) + '</dt><dd>' + (r[2] ? r[1] : esc(r[1])) + '</dd></div>';
      }).join('') + '</dl>' : '';
    }

    // 1) the price, always first so it is visible without scrolling
    var out = $('#summary-amounts');
    if (out) {
      var a = amountValue(pay.amount), has = !isNaN(a);
      if (document.body.getAttribute('data-page') === 'step4') {
        var m = modeInfo(state.mode) || modeInfo('FPX'), base = has ? a : 0;
        out.innerHTML = '<span class="sp-label">Total to pay</span><strong class="sp-value">' + money(base + m.charge) + '</strong>' +
          '<span class="sp-note">' + (m.charge > 0
            ? money(base) + ' + ' + money(m.charge) + ' ' + (m.value === 'FPX' ? 'FPX' : 'card') + ' service charge'
            : 'No service charge for this payment mode') + '</span>';
      } else {
        out.innerHTML = '<span class="sp-label">Payment amount</span><strong class="sp-value">' + (has ? money(a) : 'RM —') + '</strong>' +
          '<span class="sp-note">' + (has ? 'Any service charge is shown at Step 4.' : 'Enter the amount in Step 1.') + '</span>';
      }
    }

    // 2) compact details
    var html = '<section class="sum-sec"><h3>' + icon('wallet', 'icon-sm') + 'Payment</h3>' +
      rows([['Category', cat.name], ['Type', pay.type], ['For', pay.paymentFor === 'NOT APPLICABLE' ? '' : pay.paymentFor]]) + '</section>';

    html += '<section class="sum-sec"><h3>' + icon('user', 'icon-sm') + 'Payer' + roleBadge(payer.type) + '</h3>';
    html += (payer.name || payer.email) ? rows([['Name', payer.name], ['Email', payer.email ? esc(payer.email).replace('@', '<wbr>@') : '', true]])
      : '<p class="sum-empty">Filled in at Step 2</p>';
    html += '</section>';

    if (payer.forWhom === 'other') {
      html += '<section class="sum-sec"><h3>' + icon('users', 'icon-sm') + 'Paying for' + roleBadge(tp.type) + '</h3>' +
        rows([['Name', tp.name || 'Details needed']]) + '</section>';
    } else if (payer.forWhom === 'self') {
      html += '<section class="sum-sec"><h3>' + icon('users', 'icon-sm') + 'Paying for<span class="sum-self">Myself</span></h3></section>';
    }
    box.innerHTML = html;
  }



  function addressComplete() {
    var a = state.addr || {};
    return !!(String(a.line1 || '').trim() && String(a.postcode || '').trim() && String(a.city || '').trim() && a.state && a.country);
  }

  /* =====================================================================
     PAGE: Home
     ===================================================================== */
  function initHome() {
    if (param('reset')) { Store.clear(); try { history.replaceState(null, '', 'index.html'); } catch (e) { /* file:// */ } }

    var list = $('#bank-list');
    if (list) {
      list.innerHTML = D.fpxBanks.map(function (b) {
        return '<li data-name="' + esc(b.name.toLowerCase() + ' ' + b.code.toLowerCase()) + '">' + bankBadge(b) +
          '<span>' + esc(b.name) + (b.note ? '<small>' + esc(b.note) + '</small>' : '') + '</span></li>';
      }).join('');
      $('#bank-count').textContent = D.fpxBanks.length;
      var shown = D.fpxBanks.filter(function (b) { return b.preview; });
      $('#bank-preview').innerHTML = shown.map(function (b) {
        return bankBadge(b, true);
      }).join('') + '<span class="more">+' + (D.fpxBanks.length - shown.length) + ' more</span>';
      var f = $('#bank-filter'), none = $('#bank-none');
      f.addEventListener('input', function () {
        var q = f.value.trim().toLowerCase(), shown = 0;
        $$('li', list).forEach(function (li) {
          var hit = li.getAttribute('data-name').indexOf(q) !== -1;
          li.hidden = !hit;
          if (hit) shown++;
        });
        none.hidden = shown > 0;
      });
    }
    renderDocLinks('#guide-links', D.guides);
    renderDocLinks('#policy-links', D.policies);
  }
  function bankBadge(b, withTitle) {
    return '<span class="bank-badge" style="background:' + b.color + (b.text ? ';color:' + b.text : '') + '"' +
      (withTitle ? ' title="' + esc(b.name) + '" role="img" aria-label="' + esc(b.name) + '"' : ' aria-hidden="true"') + '>' + esc(b.code) + '</span>';
  }
  function docHref(item) {
    return item.url || ('service.html?s=doc&t=' + encodeURIComponent(item.label));
  }
  function renderDocLinks(sel, items) {
    var ul = $(sel);
    if (!ul) return;
    ul.innerHTML = items.map(function (it) {
      var ext = !!it.url;
      return '<li><a href="' + esc(docHref(it)) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
        icon('file', 'icon-sm') + '<span>' + esc(it.label) + (ext ? '<span class="visually-hidden"> (opens in a new tab)</span>' : '') + '</span></a></li>';
    }).join('');
  }

  /* =====================================================================
     PAGE: Other Payment — choose a category
     ===================================================================== */
  function initCategories() {
    if (param('need') === 'category') $('#need-category').hidden = false;

    var wrap = $('#category-groups');
    wrap.innerHTML = D.groups.map(function (g) {
      var cats = D.categories.filter(function (c) { return c.group === g.id; });
      return '<section class="cat-group tone-' + g.tone + '" data-group="' + g.id + '" aria-labelledby="g-' + g.id + '">' +
        '<h2 id="g-' + g.id + '"><span class="tile">' + icon(g.icon, 'icon-sm') + '</span><span>' + esc(g.title) + '</span></h2>' +
        '<div class="cat-grid">' + cats.map(function (c) {
          var i = D.categories.indexOf(c);
          var chip = c.taxRelief ? '<span class="chip chip-gold">' + icon('receipt', 'icon-sm') + 'Tax relief claim available</span>'
            : (/WITHOUT TAX/.test(c.code) ? '<span class="chip chip-gray">No tax exemption</span>' : '');
          var hay = (c.name + ' ' + c.code + ' ' + c.desc + ' ' + (c.keywords || '') + ' ' + g.title).toLowerCase();
          return '<div class="cat-option" data-search="' + esc(hay) + '">' +
            '<input type="radio" name="category" id="cat-' + i + '" value="' + esc(c.code) + '">' +
            '<label for="cat-' + i + '">' +
            '<span class="cat-icon tile">' + icon(g.icon) + '</span>' +
            '<span class="cat-name">' + esc(c.name) + '</span>' +
            '<span class="cat-code">Original menu name: ' + esc(c.code) + '</span>' +
            '<span class="cat-desc">' + esc(c.desc) + '</span>' + chip +
            '<span class="tick">' + icon('check') + '</span>' +
            '</label></div>';
        }).join('') + '</div></section>';
    }).join('');

    var radios = $$('input[name="category"]');
    var label = $('#selected-label'), err = $('#category-error');
    function update() {
      var r = $('input[name="category"]:checked');
      var c = r ? getCat(r.value) : null;
      label.innerHTML = c ? 'Selected: <strong>' + esc(c.name) + '</strong>' : 'No category selected yet';
      if (c) { err.hidden = true; $('#need-category').hidden = true; }
    }
    radios.forEach(function (r) {
      if (r.value === state.category) r.checked = true;
      r.addEventListener('change', update);
      r.nextElementSibling.addEventListener('dblclick', function () { r.checked = true; update(); proceed(); });
    });
    update();

    var search = $('#cat-search'), count = $('#search-count'), none = $('#no-results');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase(), total = 0;
      $$('.cat-group').forEach(function (g) {
        var n = 0;
        $$('.cat-option', g).forEach(function (o) {
          var hit = !q || o.getAttribute('data-search').indexOf(q) !== -1;
          o.hidden = !hit;
          if (hit) n++;
        });
        g.hidden = n === 0;
        total += n;
      });
      none.hidden = total > 0;
      count.textContent = q ? total + ' of ' + D.categories.length + ' categories shown' : 'All ' + D.categories.length + ' categories shown';
    });

    function proceed() {
      var r = $('input[name="category"]:checked');
      if (!r) {
        err.hidden = false;
        var first = $('.cat-option:not([hidden]) input');
        if (first) first.focus();
        return;
      }
      if (state.category !== r.value) {
        state.pay = state.pay || {};
        state.pay.type = '';
        state.pay.paymentFor = '';
        state.done = {};
        state.taxDecision = '';
      }
      state.category = r.value;
      save();
      go('payment-info.html');
    }
    $('#continue-btn').addEventListener('click', proceed);
  }

  /* =====================================================================
     PAGE: Step 1 — Payment information
     ===================================================================== */
  function initStep1() {
    var cat = getCat(state.category);
    if (!cat) { location.replace('other-payment.html?need=category'); return; }
    initStepper(1);

    $('#cat-name').textContent = cat.name;
    $('#cat-code').textContent = cat.code;
    var tax = $('#cat-tax');
    if (tax) tax.hidden = !cat.taxRelief;

    var typeSel = $('#pay-type');
    typeSel.innerHTML = '<option value="">Please choose payment type</option>' +
      cat.types.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('');
    var forSel = $('#pay-for');
    var forOpts = cat.paymentFor.length ? cat.paymentFor : ['NOT APPLICABLE'];
    forSel.innerHTML = '<option value="">Please select payment for (optional)</option>' +
      forOpts.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('');

    bindForm($('#step-form'));
    wireLive($('#step-form'));

    var desc = $('#pay-desc'), counter = $('#desc-count');
    function count() { counter.textContent = '(' + desc.value.length + '/' + desc.maxLength + ' characters)'; }
    desc.addEventListener('input', count);
    count();

    var amt = $('#pay-amount');
    amt.addEventListener('input', function () {
      var clean = amt.value.replace(/[^\d.,]/g, '');
      if (clean !== amt.value) setValue(amt, clean);
    });
    amt.addEventListener('blur', function () {
      var a = amountValue(amt.value);
      if (!isNaN(a) && a > 0) { setValue(amt, a.toFixed(2)); validateField(amt); }
    });

    $('#step-form').addEventListener('submit', function (e) {
      e.preventDefault();
      syncAll($('#step-form'));
      if (!validateAll($('#step-form'))) return;
      state.done = state.done || {};
      state.done[1] = true;
      save();
      go('payer-info.html');
    });
    renderSummary();
  }

  /* =====================================================================
     PAGE: Step 2 — Payer information (self or third party)
     ===================================================================== */
  function fillPayerTypes(sel) {
    sel.innerHTML = '<option value="">Please choose payer type</option>' +
      D.payerTypes.map(function (p) { return '<option value="' + esc(p.value) + '">' + esc(p.label) + '</option>'; }).join('');
  }
  function wireStaffNo(typeSel, field, labelSpan, input) {
    function apply() {
      var info = payerTypeInfo(typeSel.value);
      var need = !!(info && info.needsId);
      field.hidden = !need;
      if (need) labelSpan.textContent = info.idLabel;
      if (!need) showResult(input, '');
    }
    typeSel.addEventListener('change', apply);
    apply();
  }
  function wireIdType(groupName, input, hint) {
    function apply() {
      var t = $('input[name="' + groupName + '"]:checked').value;
      if (t === 'PASSPORT') {
        input.placeholder = 'e.g. A12345678';
        input.setAttribute('inputmode', 'text');
        input.maxLength = 15;
        hint.textContent = 'Letters and digits as printed on the passport, no spaces.';
      } else {
        input.placeholder = 'YYMMDD-PB-####';
        input.setAttribute('inputmode', 'numeric');
        input.maxLength = 14;
        hint.textContent = '12 digits from the MyKad. Dashes are optional.';
      }
      if (input.value.trim()) { input.dataset.touched = '1'; validateField(input); }
    }
    $$('input[name="' + groupName + '"]').forEach(function (r) { r.addEventListener('change', apply); });
    input.addEventListener('blur', function () {
      var res = checkId(input);
      if (input.value.trim() && !res.msg && res.formatted && res.formatted !== input.value) {
        setValue(input, res.formatted);
        validateField(input);
      }
    });
    apply();
  }

  function initStep2() {
    if (!state.done || !state.done[1]) { location.replace('payment-info.html'); return; }
    var cat = getCat(state.category);
    initStepper(2);

    fillPayerTypes($('#payer-type'));
    fillPayerTypes($('#tp-type'));

    var form = $('#step-form');
    bindForm(form);
    wireLive(form);

    wireStaffNo($('#payer-type'), $('#payer-staffno-field'), $('#payer-staffno-label'), $('#payer-staffno'));
    wireStaffNo($('#tp-type'), $('#tp-staffno-field'), $('#tp-staffno-label'), $('#tp-staffno'));
    wireIdType('payerIdType', $('#payer-id'), $('#payer-id-hint'));
    wireIdType('tpIdType', $('#tp-id'), $('#tp-id-hint'));

    // self or third party
    var panel = $('#tp-panel');
    function whoApply() {
      var other = $('input[name="forWhom"]:checked').value === 'other';
      panel.hidden = !other;
      $('#payer-heading').textContent = other ? 'Your details (the person paying)' : 'Your details';
    }
    $$('input[name="forWhom"]').forEach(function (r) { r.addEventListener('change', whoApply); });
    whoApply();

    // country: type-ahead instead of a long list; country -> state helper
    var country = $('#country'), st = $('#state');
    initCombobox(country, D.countries, countryCanonical, D.countryAliases, 'No matching country');
    initCombobox(st, D.states, stateCanonical, D.stateAliases, 'No matching state');
    country.addEventListener('change', function () {
      var c = countryCanonical(country.value);
      if (!c) return;
      var outside = c !== 'Malaysia';
      if (outside && st.value !== D.states[D.states.length - 1]) setValue(st, D.states[D.states.length - 1]);
      if (!outside && st.value === D.states[D.states.length - 1]) setValue(st, '');
      var pc = $('#postcode');
      if (pc.value.trim()) validateField(pc);
    });

    // tax relief hint
    if (cat && cat.taxRelief) {
      $('#tax-callout').hidden = false;
      $('#tax-cat').textContent = cat.name;
      $('#address-badge').className = 'opt';
      $('#address-badge').textContent = 'Needed for tax relief';
    }
    wireAddressGroup();

    $('#back-btn').addEventListener('click', function () { syncAll(form); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      syncAll(form);
      if (!validateAll(form)) return;
      state.done[2] = true;
      if (addressComplete()) state.taxDecision = '';
      save();
      go('confirmation.html');
    });

    if (location.hash === '#address-section') {
      setTimeout(function () {
        var a = $('#addr1');
        a.scrollIntoView({ block: 'center' });
        a.focus({ preventScroll: true });
      }, 50);
    }
    renderSummary();
  }

  /* =====================================================================
     PAGE: Step 3 — Confirmation (review)
     ===================================================================== */
  function dash(v) {
    return (v === undefined || v === null || String(v).trim() === '') ? '<span class="empty">Not provided</span>' : esc(v);
  }
  function reviewBlock(title, editHref, rows, tone, iconName, asideHtml) {
    return '<section class="review-block' + (tone ? ' tone-' + tone : '') + '"><div class="review-head"><h3>' +
      (iconName ? '<span class="tile">' + icon(iconName, 'icon-sm') + '</span>' : '') + esc(title) + '</h3>' +
      '<a href="' + editHref + '">' + icon('edit', 'icon-sm') + 'Edit<span class="visually-hidden"> ' + esc(title) + '</span></a></div>' +
      '<div class="review-body' + (asideHtml ? ' has-aside' : '') + '"><dl class="review-list">' + rows.map(function (r) {
        return '<div' + (r[2] ? ' style="grid-column:1/-1"' : '') + '><dt>' + esc(r[0]) + '</dt><dd>' + (r[3] ? r[1] : dash(r[1])) + '</dd></div>';
      }).join('') + '</dl>' + (asideHtml || '') + '</div></section>';
  }
  function idLabel(t) { return t === 'PASSPORT' ? 'Passport No.' : 'IC No. (MyKad)'; }

  function initStep3() {
    if (!state.done || !state.done[2]) { location.replace('payer-info.html'); return; }
    initStepper(3);
    var cat = getCat(state.category) || {};
    var pay = state.pay || {}, p = state.payer || {}, tp = state.tp || {}, a = state.addr || {};
    var pInfo = payerTypeInfo(p.type), tInfo = payerTypeInfo(tp.type);

    var notApplicable = !pay.paymentFor || pay.paymentFor === 'NOT APPLICABLE';
    var html = reviewBlock('Payment information', 'payment-info.html', [
      ['Payment category', esc(cat.name) + '<span class="cat-code-inline">Original: ' + esc(cat.code) + '</span>', false, true],
      ['Payment type', pay.type],
      ['Payment for', notApplicable ? '<span class="empty">Not applicable</span>' : esc(pay.paymentFor), false, true],
      ['Payment description', pay.desc, true]
    ], 'blue', 'wallet');

    var payerRows = [
      ['Paying for', p.forWhom === 'other' ? 'Someone else (third party)' : 'Myself'],
      ['Payer type', p.type ? esc(p.type) + ' ' + roleBadge(p.type) : '', false, !!p.type]
    ];
    if (pInfo && pInfo.needsId) payerRows.push(['Staff/Matric No.', p.staffNo]);
    payerRows.push(['Name', p.name], [idLabel(p.idType), p.id], ['Email address (receipt is sent here)', p.email], ['Phone number', p.phone]);
    html += reviewBlock('Payer information', 'payer-info.html', payerRows, 'teal', 'user');

    if (p.forWhom === 'other') {
      var tRows = [['Third party type', tp.type ? esc(tp.type) + ' ' + roleBadge(tp.type) : '', false, !!tp.type]];
      if (tInfo && tInfo.needsId) tRows.push(['Staff/Matric No.', tp.staffNo]);
      tRows.push(['Name', tp.name], [idLabel(tp.idType), tp.id], ['Email address', tp.email], ['Phone number', tp.phone]);
      html += reviewBlock('Third party (shown on the receipt)', 'payer-info.html#tp-panel', tRows, 'violet', 'users');
    }

    var addr = [a.line1, a.line2].filter(function (x) { return x && String(x).trim(); }).join(', ');
    html += reviewBlock('Address', 'payer-info.html#address-section', [
      ['Address', addr, true],
      ['Postcode', a.postcode], ['City', a.city], ['State', a.state], ['Country', a.country]
    ], 'orange', 'pin');
    $('#review').innerHTML = html;

    var dlg = $('#tax-dialog');
    var needsTaxCheck = cat.taxRelief && !addressComplete();
    var status = $('#tax-status');
    function renderTaxStatus() {
      if (!cat.taxRelief) { status.hidden = true; return; }
      status.hidden = false;
      if (addressComplete()) {
        status.className = 'callout callout-success tax-status';
        status.innerHTML = icon('check') + '<div><strong>Tax relief claim:</strong> name, IC/Passport No. and address are complete.</div>';
      } else if (state.taxDecision === 'skip') {
        status.className = 'callout callout-warn tax-status';
        status.innerHTML = icon('info') + '<div><strong>Tax relief claim:</strong> not claimed — the address is incomplete. <a href="payer-info.html#address-section">Add the address</a> if you want to claim.</div>';
      } else {
        status.className = 'callout callout-warn tax-status';
        status.innerHTML = icon('info') + '<div><strong>Tax relief claim:</strong> the address is missing.</div>';
      }
    }
    renderTaxStatus();

    if (needsTaxCheck) {
      var list = $('#tax-needs');
      var have = [!!String(p.name || '').trim(), !!String(p.id || '').trim(), addressComplete()];
      list.innerHTML = D.taxReliefNeeds.map(function (n, i) {
        return '<li>' + esc(n) + ' — ' + (have[i] ? '<span class="ok">provided</span>' : '<span class="missing">missing</span>') + '</li>';
      }).join('');
      $('#tax-add').addEventListener('click', function () {
        state.taxDecision = '';
        save();
        go('payer-info.html#address-section');
      });
      $('#tax-skip').addEventListener('click', function () {
        state.taxDecision = 'skip';
        save();
        dlg.close();
        renderTaxStatus();
        $('#next-btn').focus();
      });
      if (state.taxDecision !== 'skip' && dlg.showModal) dlg.showModal();
    }

    $('#next-btn').addEventListener('click', function () {
      if (needsTaxCheck && state.taxDecision !== 'skip' && dlg.showModal) { dlg.showModal(); return; }
      state.done[3] = true;
      save();
      go('submission.html');
    });
    renderSummary();
  }

  /* =====================================================================
     PAGE: Step 4 — Payment submission
     ===================================================================== */
  var captchaText = '';
  var CAP_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  function newCaptcha() {
    captchaText = '';
    for (var i = 0; i < 5; i++) captchaText += CAP_CHARS.charAt(Math.floor(Math.random() * CAP_CHARS.length));
    var c = $('#captcha');
    var dpr = window.devicePixelRatio || 1, w = 150, h = 44;
    c.width = w * dpr; c.height = h * dpr;
    c.style.width = w + 'px'; c.style.height = h + 'px';
    var x = c.getContext('2d');
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.fillStyle = '#E8EDF5';
    x.fillRect(0, 0, w, h);
    for (var l = 0; l < 6; l++) {
      x.strokeStyle = 'rgba(28,79,176,' + (0.15 + Math.random() * 0.2) + ')';
      x.lineWidth = 1 + Math.random();
      x.beginPath();
      x.moveTo(Math.random() * w, Math.random() * h);
      x.lineTo(Math.random() * w, Math.random() * h);
      x.stroke();
    }
    x.font = 'bold 23px "Segoe UI", Arial, sans-serif';
    x.textBaseline = 'middle';
    for (var k = 0; k < captchaText.length; k++) {
      x.save();
      x.translate(16 + k * 25, h / 2 + (Math.random() * 6 - 3));
      x.rotate((Math.random() - 0.5) * 0.5);
      x.fillStyle = ['#0B2350', '#12306B', '#1C4FB0', '#2E3A59'][k % 4];
      x.fillText(captchaText.charAt(k), 0, 0);
      x.restore();
    }
    c.setAttribute('aria-label', 'CAPTCHA image with 5 characters');
  }

  function initStep4() {
    if (!state.done || !state.done[3]) { location.replace('confirmation.html'); return; }
    initStepper(4);
    var pay = state.pay || {};

    var modes = $('#modes');
    modes.innerHTML = D.paymentModes.map(function (m) {
      return '<div class="choice"><input type="radio" name="mode" id="mode-' + m.value + '" value="' + m.value + '" data-bind="mode"' +
        (m.value === 'FPX' ? ' checked' : '') + '>' +
        '<label for="mode-' + m.value + '"><span class="radio-dot"></span><span class="choice-body">' +
        '<span class="choice-top"><span class="choice-title">' + esc(m.title) + '</span>' +
        '<span class="pay-badges">' + m.badges.map(function (b) { return '<span class="pay-badge">' + esc(b) + '</span>'; }).join('') + '</span></span>' +
        '<span class="choice-desc">' + esc(m.desc) + '</span>' +
        '</span></label></div>';
    }).join('');

    var form = $('#step-form');
    bindForm(form);
    wireLive(form);

    function amounts() {
      var m = $('input[name="mode"]:checked').value, mode = null;
      D.paymentModes.forEach(function (x) { if (x.value === m) mode = x; });
      var a = amountValue(pay.amount) || 0, c = mode ? mode.charge : 0;
      $('#amt').textContent = money(a);
      $('#charge').textContent = money(c);
      $('#total').textContent = money(a + c);
      $('#charge-label').textContent = 'Service charge (' + (m === 'FPX' ? 'FPX' : 'card') + ')';
    }
    $$('input[name="mode"]').forEach(function (r) { r.addEventListener('change', amounts); });
    amounts();

    newCaptcha();
    $('#captcha-refresh').addEventListener('click', function () {
      newCaptcha();
      var ci = $('#captcha-input');
      ci.value = '';
      showResult(ci, '');
      ci.focus();
    });
    $('#captcha-input').addEventListener('input', function () {
      var ci = $('#captcha-input'), pos = ci.selectionStart;
      ci.value = ci.value.toUpperCase();
      try { ci.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      syncAll(form);
      if (!validateAll(form)) return;
      var d = new Date();
      var stamp = d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
      state.ref = 'EPR-' + stamp + '-' + String(Math.floor(1000 + Math.random() * 9000));
      state.submittedAt = d.toISOString();
      var p = state.payer || {}, tp = state.tp || {}, m = modeInfo(state.mode), other = p.forWhom === 'other';
      state.history = [{
        date: state.submittedAt, ref: state.ref, bankRef: '', category: state.category, type: pay.type,
        paymentFor: pay.paymentFor, desc: pay.desc, amount: amountValue(pay.amount) || 0, charge: m ? m.charge : 0,
        mode: state.mode, status: 'pending', payerName: p.name, email: p.email, idType: p.idType, id: p.id,
        onBehalfOf: other ? tp.name : '', tpEmail: other ? tp.email : '', tpId: other ? tp.id : ''
      }].concat(state.history || []).slice(0, 10);
      var btn = $('#submit-btn');
      btn.disabled = true;
      btn.innerHTML = icon('send') + 'Submitting…';
      save();
      setTimeout(function () { go('complete.html'); }, 500);
    });
    renderSummary();
  }

  /* =====================================================================
     PAGE: Complete (prototype ends here — no payment is made)
     ===================================================================== */
  function initComplete() {
    var box = $('#complete-summary');
    if (!state.ref) {
      $('#complete-ok').hidden = true;
      $('#complete-empty').hidden = false;
      return;
    }
    var cat = getCat(state.category) || {};
    var pay = state.pay || {}, p = state.payer || {}, tp = state.tp || {};
    var mode = null;
    D.paymentModes.forEach(function (m) { if (m.value === state.mode) mode = m; });
    var a = amountValue(pay.amount) || 0, c = mode ? mode.charge : 0;
    var d = new Date(state.submittedAt || Date.now());
    $('#ref-no').textContent = state.ref;
    $('#ref-date').textContent = d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    $('#ref-mode').textContent = mode ? mode.title : '';
    var rows = [
      ['Payment category', cat.name],
      ['Payment type', pay.type],
      ['Payer', p.name],
      ['Receipt email', p.email]
    ];
    if (p.forWhom === 'other') rows.push(['Paid on behalf of', tp.name]);
    rows.push(['Amount', money(a)], ['Service charge', money(c)], ['Total', money(a + c)]);
    box.innerHTML = rows.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + dash(r[1]) + '</dd></div>';
    }).join('');
    $('#new-payment').addEventListener('click', function () { Store.clear(true); go('index.html'); });
  }

  /* =====================================================================
     PAGE: Service placeholder (original features outside the study)
     ===================================================================== */
  function initService() {
    var key = param('s');
    var svc = D.services[key];
    if (key === 'doc') {
      svc = { title: param('t') || 'Document', who: 'Everyone',
        text: 'The link to this document on the live ePay UUM site still needs to be confirmed, so the prototype cannot open it yet.' };
    }
    if (!svc) svc = { title: 'Page not found', who: 'Everyone', text: 'This page is not part of the prototype.' };
    document.title = svc.title + ' · ePay UUM (prototype)';
    $('#svc-title').textContent = svc.title;
    $('#svc-who').textContent = svc.who;
    $('#svc-text').textContent = svc.text;
  }

  /* =====================================================================
     Check Payment Status (no database: sample records + this tab's payments)
     ===================================================================== */
  function normId(v) { return String(v || '').replace(/[\s-]/g, '').toUpperCase(); }
  function maskEmail(e) {
    var parts = String(e || '').split('@');
    if (parts.length < 2) return e;
    var n = parts[0];
    return n.charAt(0) + '***' + (n.length > 2 ? n.charAt(n.length - 1) : '') + '@' + parts[1];
  }
  function maskId(v) {
    var n = normId(v);
    return n.length <= 4 ? n : new Array(n.length - 3).join('*') + n.slice(-4);
  }
  function modeInfo(v) {
    for (var i = 0; i < D.paymentModes.length; i++) if (D.paymentModes[i].value === v) return D.paymentModes[i];
    return null;
  }
  function groupOf(code) {
    var c = getCat(code) || {};
    for (var i = 0; i < D.groups.length; i++) if (D.groups[i].id === c.group) return D.groups[i];
    return { tone: 'blue', icon: 'receipt' };
  }
  function ymd(d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  function fmtDate(iso, withTime) {
    var d = new Date(iso);
    var s = ('0' + d.getDate()).slice(-2) + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
    if (withTime) s += ', ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    return s;
  }
  function statusChip(st) {
    var m = D.statuses[st];
    return '<span class="status ' + m.cls + '">' + icon(m.icon, 'icon-sm') + m.label + '</span>';
  }

  function allRecords() {
    var lk = state.lookup || {};
    var email = String(lk.email || '').trim().toLowerCase(), id = normId(lk.id);
    var mine = (state.history || []).filter(function (h) {
      var emails = [h.email, h.tpEmail].map(function (x) { return String(x || '').trim().toLowerCase(); });
      return emails.indexOf(email) !== -1 && [normId(h.id), normId(h.tpId)].indexOf(id) !== -1;
    });
    var payerName = mine.length ? mine[0].payerName : (email === D.demoIdentity.email ? 'Demo User' : 'Sample Payer');
    var now = new Date();
    var demo = D.demoPayments.map(function (r, i) {
      var d = new Date(now.getTime());
      d.setDate(d.getDate() - r.daysAgo);
      var hm = r.time.split(':');
      d.setHours(+hm[0], +hm[1], 0, 0);
      if (d > now) d = new Date(now.getTime() - 40 * 60000);
      var m = modeInfo(r.mode) || { charge: 0 };
      var cat = getCat(r.category) || {};
      return {
        date: d.toISOString(), sample: true,
        ref: 'EPR-' + ymd(d) + '-' + String(1000 + ((i + 3) * 2731) % 9000),
        bankRef: r.mode === 'FPX' ? '2' + ymd(d).slice(2) + String(100000 + ((i + 1) * 48271) % 900000)
                                  : 'AUTH ' + String(100000 + ((i + 1) * 69621) % 900000),
        category: r.category, type: (cat.types || [r.category])[0], paymentFor: r.paymentFor || '',
        desc: r.desc, amount: r.amount, charge: m.charge, mode: r.mode, status: r.status,
        payerName: payerName, email: lk.email, onBehalfOf: r.onBehalfOf || ''
      };
    });
    return mine.concat(demo).map(function (r) {
      var cat = getCat(r.category) || {};
      r.catName = cat.name || r.category;
      return r;
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }

  function initLookup() {
    var form = $('#lookup-form');
    if (param('prefill') && state.history && state.history.length) {
      var last = state.history[0];
      state.lookup = { email: last.email, idType: last.idType || 'MYKAD', id: last.id };
    }
    bindForm(form);
    wireLive(form);
    wireIdType('lkIdType', $('#lk-id'), $('#lk-id-hint'));
    $('#demo-fill').addEventListener('click', function () {
      var d = D.demoIdentity;
      setValue($('#lk-email'), d.email);
      var r = $('#lk-idtype-' + (d.idType === 'PASSPORT' ? 'passport' : 'mykad'));
      r.checked = true;
      r.dispatchEvent(new Event('change', { bubbles: true }));
      setValue($('#lk-id'), d.id);
      validateField($('#lk-email'));
      validateField($('#lk-id'));
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      syncAll(form);
      if (!validateAll(form)) return;
      state.lookup.at = Date.now();
      save();
      go('payment-history.html');
    });
  }

  function timelineHtml(r) {
    var steps;
    if (r.status === 'success') steps = [['done', 'Payment submitted', fmtDate(r.date, true)], ['done', 'Approved by the bank', ''], ['done', 'Received by UUM', '']];
    else if (r.status === 'pending') steps = [['done', 'Payment submitted', fmtDate(r.date, true)], ['current', 'Waiting for bank clearance', 'Recheck within 24 hours (working days)'], ['todo', 'Received by UUM', '']];
    else steps = [['done', 'Payment submitted', fmtDate(r.date, true)], ['fail', 'Not approved by the bank', 'The payment was not completed']];
    var ico = { done: 'check', current: 'clock', todo: 'clock', fail: 'x' };
    return '<ol class="timeline" aria-label="Payment progress">' + steps.map(function (t) {
      return '<li class="tl-' + t[0] + '"><span class="tl-dot">' + icon(ico[t[0]], 'icon-sm') + '</span><span><strong>' + esc(t[1]) + '</strong>' +
        (t[2] ? '<small>' + esc(t[2]) + '</small>' : '') + '</span></li>';
    }).join('') + '</ol>';
  }
  function detailHtml(r) {
    var m = modeInfo(r.mode) || {};
    var rows = [
      ['ePay reference', '<span class="mono">' + esc(r.ref) + '</span>', true],
      ['Bank / FPX reference', r.bankRef ? '<span class="mono">' + esc(r.bankRef) + '</span>' : '<span class="empty">Not issued yet</span>', true],
      ['Payment mode', esc(m.title || r.mode), true],
      ['Payment category', esc(r.catName) + ' <span class="cat-code-inline">(' + esc(r.category) + ')</span>', true],
      ['Payment type', esc(r.type), true],
      ['Payment for', r.paymentFor ? esc(r.paymentFor) : '<span class="empty">Not provided</span>', true],
      ['Description', esc(r.desc), true]
    ];
    if (r.onBehalfOf) rows.push(['Paid on behalf of', esc(r.onBehalfOf), true]);
    rows.push(['Amount', money(r.amount), true], ['Service charge', money(r.charge), true], ['Total', '<strong>' + money(r.amount + r.charge) + '</strong>', true]);
    var action = r.status === 'success'
      ? '<a class="btn btn-primary btn-sm" href="receipt.html?ref=' + encodeURIComponent(r.ref) + '">' + icon('file', 'icon-sm') + 'View receipt</a>'
      : r.status === 'failed'
        ? '<a class="btn btn-secondary btn-sm" href="other-payment.html">' + icon('refresh', 'icon-sm') + 'Make the payment again</a>'
        : '<span class="detail-note">' + icon('clock', 'icon-sm') + 'The receipt will be available once the payment is successful.</span>';
    return '<div class="detail-box"><dl class="review-list">' + rows.map(function (x) {
      return '<div><dt>' + esc(x[0]) + '</dt><dd>' + x[1] + '</dd></div>';
    }).join('') + '</dl><div class="detail-side">' + timelineHtml(r) + '<div class="detail-action">' + action + '</div></div></div>';
  }
  function rowHtml(r, i) {
    var g = groupOf(r.category), did = 'detail-' + i;
    var hay = (r.ref + ' ' + r.catName + ' ' + r.category + ' ' + r.desc).toLowerCase();
    return '<tr class="h-row" data-status="' + r.status + '" data-detail="' + did + '" data-search="' + esc(hay) + '">' +
      '<td data-label="Date">' + fmtDate(r.date) + '</td>' +
      '<td data-label="ePay reference"><span class="mono">' + esc(r.ref) + '</span></td>' +
      '<td data-label="Payment"><span class="pay-cell"><span class="tile tone-' + g.tone + '">' + icon(g.icon, 'icon-sm') + '</span>' +
        '<span><strong>' + esc(r.catName) + '</strong><small>' + esc(r.desc) + (r.onBehalfOf ? ' · for ' + esc(r.onBehalfOf) : '') + '</small></span></span></td>' +
      '<td data-label="Amount" class="num">' + money(r.amount + r.charge) + '</td>' +
      '<td data-label="Status">' + statusChip(r.status) + (r.sample ? '' : '<span class="chip chip-gray session-tag">This session</span>') + '</td>' +
      '<td class="row-actions"><button type="button" class="btn btn-secondary btn-sm row-toggle" aria-expanded="false" aria-controls="' + did + '">' +
        '<span class="t">Details</span>' + icon('chevron-down', 'icon-sm') + '</button></td></tr>' +
      '<tr class="detail-row" id="' + did + '" hidden><td colspan="6">' + detailHtml(r) + '</td></tr>';
  }

  function initHistory() {
    if (!state.lookup || !state.lookup.email) { location.replace('check-status.html'); return; }
    $('#who-email').textContent = maskEmail(state.lookup.email);
    $('#who-id').textContent = maskId(state.lookup.id);
    var recs = allRecords();
    var count = { success: 0, pending: 0, failed: 0 }, total = 0;
    recs.forEach(function (r) {
      count[r.status]++;
      if (r.status === 'success') total += r.amount + r.charge;
    });
    $('#stat-total').textContent = money(total);
    $('#stat-success').textContent = count.success;
    $('#stat-pending').textContent = count.pending;
    $('#stat-failed').textContent = count.failed;

    var body = $('#history-body');
    body.innerHTML = recs.map(rowHtml).join('');
    $$('.row-toggle', body).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        document.getElementById(btn.getAttribute('aria-controls')).hidden = open;
        $('.t', btn).textContent = open ? 'Details' : 'Hide';
        btn.closest('tr').classList.toggle('is-open', !open);
      });
    });
    function apply() {
      var f = $('input[name="hfilter"]:checked').value, q = $('#h-search').value.trim().toLowerCase(), shown = 0;
      $$('tr.h-row', body).forEach(function (tr) {
        var ok = (f === 'all' || tr.getAttribute('data-status') === f) && (!q || tr.getAttribute('data-search').indexOf(q) !== -1);
        var det = document.getElementById(tr.getAttribute('data-detail'));
        tr.hidden = !ok;
        det.hidden = !ok || $('.row-toggle', tr).getAttribute('aria-expanded') !== 'true';
        if (ok) shown++;
      });
      $('#h-none').hidden = shown > 0;
    }
    $$('input[name="hfilter"]').forEach(function (r) { r.addEventListener('change', apply); });
    $('#h-search').addEventListener('input', apply);
    $('#sign-out').addEventListener('click', function () {
      delete state.lookup;
      save();
      go('check-status.html');
    });
  }

  function initReceipt() {
    var ref = param('ref'), r = null;
    if (state.lookup && state.lookup.email) {
      allRecords().forEach(function (x) { if (x.ref === ref) r = x; });
    }
    if (!r || r.status !== 'success') {
      $('#receipt').hidden = true;
      $$('.receipt-actions').forEach(function (el) { el.hidden = true; });
      $('#receipt-none').hidden = false;
      return;
    }
    var m = modeInfo(r.mode) || {};
    var rows = [
      ['Receipt / ePay reference', r.ref], ['Bank / FPX reference', r.bankRef], ['Date and time', fmtDate(r.date, true)],
      ['Payment mode', m.title || r.mode], ['Payer name', r.payerName], ['Email address', r.email],
      ['Payment category', r.catName + ' (' + r.category + ')'], ['Payment type', r.type],
      ['Payment for', r.paymentFor || 'Not provided'], ['Description', r.desc]
    ];
    if (r.onBehalfOf) rows.push(['Paid on behalf of', r.onBehalfOf]);
    $('#receipt-grid').innerHTML = rows.map(function (x) {
      return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>';
    }).join('');
    $('#receipt-amounts').innerHTML =
      '<div class="amount-row"><span>Payment amount</span><span>' + money(r.amount) + '</span></div>' +
      '<div class="amount-row"><span>Service charge</span><span>' + money(r.charge) + '</span></div>' +
      '<div class="amount-row"><span>Total paid</span><span>' + money(r.amount + r.charge) + '</span></div>';
    $('#print-btn').addEventListener('click', function () { window.print(); });
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    injectSprite();
    var page = document.body.getAttribute('data-page');
    var map = {
      home: initHome, categories: initCategories, step1: initStep1, step2: initStep2,
      step3: initStep3, step4: initStep4, complete: initComplete, service: initService,
      lookup: initLookup, history: initHistory, receipt: initReceipt
    };
    if (map[page]) map[page]();
  });
})();
