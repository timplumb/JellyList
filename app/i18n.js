/* JellyList internationalisation — English foundation, AGPL-3.0-only. */
'use strict';
const JellyListI18n = (() => {
  const locale = 'en-GB';
  let dictionary = Object.create(null);
  const formatters = new Map();
  const rules = new Intl.PluralRules(locale);
  const dates = new Intl.DateTimeFormat(locale, {dateStyle:'short',timeStyle:'medium'});
  async function init() {
    const response = await fetch('./languages/en.json');
    if (!response.ok) throw new Error('Language dictionary unavailable');
    const data = await response.json();
    if (!data || Array.isArray(data) || typeof data !== 'object' || Object.values(data).some(v=>typeof v!=='string')) throw new Error('Invalid language dictionary');
    dictionary = Object.assign(Object.create(null), data);
  }
  function t(key, values = {}) {
    return (dictionary[key] ?? key).replace(/\{(\w+)\}/g, (match,name)=>Object.hasOwn(values,name)?String(values[name]):match);
  }
  function plural(key, count, values = {}) {
    const form = key+'.'+rules.select(count);
    return t(Object.hasOwn(dictionary,form)?form:key+'.other',values);
  }
  function number(value, decimals = 0) {
    if (!formatters.has(decimals)) formatters.set(decimals,new Intl.NumberFormat(locale,{minimumFractionDigits:decimals,maximumFractionDigits:decimals}));
    return formatters.get(decimals).format(value);
  }
  function dateTime(value) { const date=new Date(value);return Number.isNaN(date.getTime())?'':dates.format(date); }
  function apply(root) {
    for (const el of root.querySelectorAll('[data-i18n]')) el.textContent=t(el.dataset.i18n);
    for (const attr of ['aria-label','placeholder']) for (const el of root.querySelectorAll('[data-i18n-'+attr+']')) el.setAttribute(attr,t(el.getAttribute('data-i18n-'+attr)));
    document.documentElement.lang=locale;
  }
  return {init,t,plural,number,dateTime,apply};
})();
