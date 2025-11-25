

const ConsoleLogStyles = {
  BaseLogStyle: 'padding: 0 1em; border-radius: 5px; border-right: 1px solid #aaa; border-left: 1px solid #aaa; '
}
ConsoleLogStyles.Default =     ConsoleLogStyles.BaseLogStyle + 'background-color: #33BECC; color: #2F2D30;'
ConsoleLogStyles.Debug =       ConsoleLogStyles.BaseLogStyle + 'background-color: #CFBB7B; color: #2F2D30;'
ConsoleLogStyles.Trace =       ConsoleLogStyles.BaseLogStyle + 'background-color: #36001E;'
ConsoleLogStyles.Error =       ConsoleLogStyles.BaseLogStyle + 'background-color: #f55536;'
ConsoleLogStyles.Success =     ConsoleLogStyles.BaseLogStyle + 'background-color: #4B6D41;'
ConsoleLogStyles.Development = ConsoleLogStyles.BaseLogStyle + 'background-color: #08306b;'
 
const u = { DEBUG: false }
export default u

u._logPrefix = function _logPrefix(style) {
  if(!style) {
    style = ConsoleLogStyles.Default
  }
  return [
    '%c ' + (new Date()).toISOString(),
    style,
    u.getCodeLocation()
  ]
}

u.l = function l(...msgs) {
  console.log(...u._logPrefix(ConsoleLogStyles.Default).concat(msgs))
}

u.le = function le(...msgs) {
  console.log(...u._logPrefix(ConsoleLogStyles.Error).concat(msgs))
}

u.lp = function lp(...msgs) {
  console.log(...u._logPrefix(ConsoleLogStyles.Development).concat(msgs))
}

u.ld = function ld(...msgs) {
  if(u.DEBUG) console.log(...u._logPrefix(ConsoleLogStyles.Debug).concat(['DEBUG'].concat(msgs)))
}

u.lt = function lt(...msgs) {
  console.trace(...u._logPrefix(ConsoleLogStyles.Trace).concat(msgs))
}

u.sleep = function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

u.getCodeLocation = function getCodeLocation() {
  const errStack = (new Error()).stack.split('\n')
  let index = errStack.length - 1
  for(let i = 1; i < errStack.length; i++) {
    if(!errStack[i].includes('/utilities.js') && !errStack[i].includes('/fjordutils.js')) {
      index = i
      break
    }
  }
  const codeLocation = errStack[index].split('/').at(-1).trim().slice(0, -3)
  return '/' + codeLocation
}

u.errorstr = function errorstr(err) {
  let errStr = err.stack
  let out = errStr.split(' (')[0]
  out += ' /' + errStr.split(')')[0].split('/').at(-1)
  return out
}

u.formatstr = function formatString(str, params) {
  return str.replace(/\{(\w+)\}/g, (a, b) => params[b])
},

u.numberstr = function numberstr(number, fractionDigits=1) {
  return Intl.NumberFormat('en-US', { notation: "compact", maximumFractionDigits: fractionDigits }).format(number)
}

u.moneystr = function moneystr(amount) {
  return '$' + u.numberstr(amount, 2)
}

u.timestr = function timestr(ts, config) {
  let delimiter = undefined
  if(!'ymdHMS'.includes(config[0])) {
    delimiter = config[0]
  }
  const deli = def => delimiter ? delimiter : def
  let d = new Date(ts)
  let timestr = ''
  if(config.includes('y')) timestr += d.getUTCFullYear()
  if(config.includes('m')) timestr += (timestr ? deli('/') : '') + (d.getUTCMonth() + 1 + '').padStart(2, '0')
  if(config.includes('d')) timestr += (timestr ? deli('/') : '') + (d.getUTCDate() + '').padStart(2, '0')
  if(config.includes('H')) timestr += (timestr ? deli(' ') : '') + (d.getUTCHours() + '').padStart(2, '0')
  if(config.includes('M')) timestr += (timestr ? deli(':') : '') + (d.getUTCMinutes() + '').padStart(2, '0')
  if(config.includes('S')) timestr += (timestr ? deli(':') : '') + (d.getUTCSeconds() + '').padStart(2, '0')
  return timestr
}

u.durationstr = function durationstr(seconds, short=false) {
  let durationstr = ''
  if(seconds >= 86400) durationstr += (parseInt(seconds / 86400) + '').padStart(2, '0')          + (short ? ':' : 'd : ')
  if(seconds >= 3600)  durationstr += (parseInt((seconds % 86400) / 3600) + '').padStart(2, '0') + (short ? ':' : 'h : ')
  if(seconds >= 60)    durationstr += (parseInt((seconds % 3600) / 60) + '').padStart(2, '0')    + (short ? ':' : 'm : ')
                       durationstr += (seconds % 60 + '').padStart(2, '0') + (short ? '' : 's')
  return durationstr
}

u.parseDuration = function parseDuration(timestr) {
  if(!timestr || timestr.split(':').length > 3) {
    return undefined
  }
  // "60:00:00"
  return u.sum(timestr.split(':').toReversed().map((v, i) => parseInt(v) * (60 ** i)))
}

u.max = function max(arr) {
  return arr.reduce((a, c) => a > c ? a : c, -Infinity)
}

u.min = function min(arr) {
  return arr.reduce((a, c) => a < c ? a : c, Infinity)
}

u.sum = function sum(arr) {
  try {
    return arr.reduce((a, c) => a + parseFloat(c), 0)
  } catch(e) {
    u.le('Invalid argument to sum()', arr)
  }
}

u.avg = function avg(arr) {
  return u.sum(arr) / arr.length
}

u.arreq = function arreq(a, b) {
  return JSON.stringify(a) === JSON.stringify(b)
}

u.cumsum = function cumsum(arr) {
  return arr.map((sum => value => sum += value)(0))
}

u.randInt = function randInt(from, to) {  // Both inclusive
  const fromceil = Math.ceil(from);
  const tofloor = Math.floor(to);
  return Math.floor(Math.random() * (tofloor - fromceil + 1) + fromceil)
}

u.randChoice = function randChoice(arr, size) {
  return u.scramble(arr).slice(0, size)
}

u.randVariance = function randVariance(median, deviation=0.3) {
  return u.randInt(median * (1 - deviation), median * (1 + deviation))
}

u.scramble = function scramble(arr) {
  return arr.toSorted(() => Math.random() - 0.5)
}

u.pageActive = function pageActive() {
  return !document.hidden
}

u.isobj = x => typeof x === 'object' && !Array.isArray(x) && x !== null

u.objget = function objget(object, path, defaultVal) {
  return path.split(/[\.\[\]\'\"]/).filter(p => p)
    .reduce((o, p) => o && Object.keys(o).includes(p) ? o[p] : defaultVal, object)
}

u.objset = function setPath(object, path, value) {
  path
    .split(/[\.\[\]\'\"]/)
    .reduce((o, p, i) => o[p] = path.split('.').length === ++i ? value : o[p] || {}, object)
}

u.copy = function copy(obj) {
  return JSON.parse(JSON.stringify(obj))
}

u.debounce = function debounce(func, wait=1000) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

u.when = async function when(condition, attempts=5, interval=1000) {
  let attempt = 0
  while(attempt < attempts && !condition()) {
    await u.sleep(interval)
    attempt += 1
  }
  return condition()
}

u.conditional = async function conditional(func, condition, attempts=5, interval=1000) {
  u.when(condition, attempts=attempts, interval=interval)
    .then(satisfied => satisfied ? func() : undefined)
}

u.cssvar = function getCSSVar(name) {
  return window.getComputedStyle(document.body).getPropertyValue(name);
}

u.stamp = function stamp(ts) {
  if(!ts) return parseInt(Date.now() / 1000)
  if((parseInt(ts) + '').length == 10) return ts
  if((parseInt(ts) + '').length == 13) return parseInt(ts / 1000)
  return undefined
}

u.mstamp = function mstamp(ts) {
  if(!ts) return Date.now()
  if((parseInt(ts) + '').length == 10) return parseInt(ts * 1000)
  if((parseInt(ts) + '').length == 13) return ts
  return undefined
}

u.sha1 = async function sha1(s) {
  const e = new TextEncoder();
  const h = await crypto.subtle.digest('SHA-1', e.encode(s));
  return Array.from(new Uint8Array(h)).map(v => v.toString(16).padStart(2, '0')).join('');
}

u.uniqueid = function uniqueid() {
  return Date.now().toString(36).slice(3) + Math.random().toString(36).slice(8)
}

u.playsound = async function playsound(url, volume=1) {
  let sound = new Audio(url)
  sound.volume = volume
  return sound.play().catch(e => u.le('Sound filed to play:' + e))
}

u.localStorage = function localStorage(key, val) {
  if(!val) {
    return JSON.parse(localStorage.getItem(key))
  }
  localStorage.setItem(key, JSON.stringify(val))
}

u.chromeStorage = async (key, val) => {
  if(!val) {
    return await chrome.storage.local.get([key])[key]
  }
  try {
    await chrome.storage.local.set({ [`${ key }`]: val })
  } catch(e) {
    u.le(`Could not store item ${ key } with chrome storage`)
  }
}

u.chromeStoragePromise = (key, val) => {
  if(!val) {
    return chrome.storage.local.get([key])
      .then(d => d[key])
  }
  return chrome.storage.local.set({[`${key}`]: val})
    .then(_ => val)
    .catch(e => {
      u.le(`Could not store item ${key} with chrome storage: ${e}`)
      return val
    })
}
