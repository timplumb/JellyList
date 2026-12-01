/* JellyList internationalisation — English foundation, AGPL-3.0-only. */
'use strict';
const JellyListI18n = (() => {
  const locales = {en:'en-GB',fr:'fr-FR',de:'de-DE'};
  let preference='auto', locale='en-GB', language='en';
  const preferenceKey='jellylist:language';
  let dictionary = Object.create(null);
  const formatters = new Map();
  let rules = new Intl.PluralRules(locale);
  let dates = new Intl.DateTimeFormat(locale, {dateStyle:'short',timeStyle:'medium'});
  async function init() {
    try { preference=localStorage.getItem(preferenceKey)||'auto'; } catch {}
    if(preference!=='auto'&&!Object.hasOwn(locales,preference))preference='auto';
    const detected=(navigator.languages||[navigator.language]).find(l=>Object.hasOwn(locales,l.toLowerCase().split('-')[0]));
    language=preference==='auto'?(detected?.toLowerCase().split('-')[0]||'en'):preference;
    locale=preference==='auto'&&detected?detected:locales[language];
    async function load(code){
      const response=await fetch('./languages/'+code+'.json');
      if(!response.ok)throw new Error('Language dictionary unavailable');
      const data=await response.json();
      if(!data||Array.isArray(data)||typeof data!=='object'||Object.values(data).some(v=>typeof v!=='string'))throw new Error('Invalid language dictionary');
      return data;
    }
    dictionary=Object.assign(Object.create(null),await load('en'));
    if(language!=='en')try{Object.assign(dictionary,await load(language));}catch{language='en';locale='en-GB';}
    rules=new Intl.PluralRules(locale);dates=new Intl.DateTimeFormat(locale,{dateStyle:'short',timeStyle:'medium'});formatters.clear();
  }
  function savePreference(value){if(value!=='auto'&&!Object.hasOwn(locales,value))return false;try{localStorage.setItem(preferenceKey,value);return true;}catch{return false;}}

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
  return {init,t,plural,number,dateTime,apply,savePreference,get preference(){return preference;}};
})();
