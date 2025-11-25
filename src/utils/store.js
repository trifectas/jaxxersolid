import { createEffect, on } from 'solid-js';
import { createStore } from 'solid-js/store';
import u from '../lib/fjordutils'
import ju from './jaxxerutils'
import { createResource } from 'solid-js';


export class NotificationEnum {
  static NONE = new Notification('NONE')
  static STOP = new Notification('STOP')
  static READY = new Notification('READY')

  constructor(name) {
    this.name = name
    Object.freeze(this)
  }

  str() {
    return `Notification.${ this.name }`
  }
}

export class ProviderEnum {
  static NONE = new Notification('NONE')
  static Evolution = new Notification('Evolution')
  static PragmaticPlay = new Notification('PragmaticPlay')

  constructor(name) {
    this.name = name
    Object.freeze(this)
  }

  str() {
    return `Notification.${ this.name }`
  }
}

const DefaultStorage = {
  preferences: {
    sound: false,
    expanded: false,
  },
  results: [],
  tables: {
    '12117': {
      name: 'Roulette',
      provider: ProviderEnum.Evolution,
      tag: 'Roulette',
      evotable: 'vctlz20yfnmp1ylr',
    },
    '6893': {
      name: 'Lightning Roulette',
      provider: ProviderEnum.Evolution,
      tag: 'Roulette',
      evotable: 'LightningTable01',
    },
    '6643': {
      name: 'Speed Roulette',
      provider: ProviderEnum.Evolution,
      tag: 'Roulette',
      evotable: 'lkcbrbdckjxajdol',
    },
    '600011170': {
      name: 'Instant Roulette',
      provider: ProviderEnum.Evolution,
      tag: 'evo_instantroulette',
      evotable: 'InstantRo0000001',
    },
    '600003434': {
      name: 'XXXtreme Lightning Roulette',
      provider: ProviderEnum.Evolution,
      tag: 'evo_xxxtremelightningroulette',
      evotable: 'XxxtremeLigh0001',
    },
    '600006765': {
      name: 'Roulette Green',
      provider: ProviderEnum.PragmaticPlay,
      tag: '201',
    },
    '600014331': {
      name: 'Fortune Roulette',
      provider: ProviderEnum.PragmaticPlay,
      tag: '270',
    },
    '600014465': {
      name: '777 Auto Roulette',
      provider: ProviderEnum.PragmaticPlay,
      tag: '225a21',
    },
    '600014466': {
      name: '777 Speed Auto Roulette',
      provider: ProviderEnum.PragmaticPlay,
      tag: '226a23',
    },
    '600014464': {
      name: '777 Auto Mega Roulette',
      provider: ProviderEnum.PragmaticPlay,
      tag: '210a68',
    },
  },
  pockets: {
    '12117': [],
    '6893': [],
    '6643': [],
    '600011170': [],
    '600003434': [],
    '600006765': [],
    '600014331': [],
    '600014465': [],
    '600014466': [],
    '600014464': [],
  },
  notifications: [],
}

const StoreInterface = {
  preferences: {
    sound: false,
    expanded: false,
  },
  results: [{
    amount: 0,
    line: [],
    stamp: 0,    
  }],
  pockets: {
    tablid: [{
      value: 0,
      stamp: 0,
    }]
  },
  // ===== Derived  =====
  stats: {
    stamp: 0,
    games: 0,
    wins: 0,
    winp: 0,
    balance: 0,
  },           
  sessionStats: {},    // Equal interace to stats
  notifications: [{
    stamp: 0,
    type: Notification.NONE,
    tableid: '',
  }],
}

function getDefaultStoreValue() {
  return {
    preferences: {
      sound: false,
      expanded: false,
    },
    results: [],
    pockets: {},
    // ===== Derived  =====
    stats: {
      stamp: u.stamp(),
      games: 0,
      wins: 0,
      winp: 0,
      balance: 0
    },
    sessionstats: {
      stamp: u.stamp(),
      games: 0,
      wins: 0,
      winp: 0,
      balance: 0,
    },
    notifications: [],
  }
}


export function initChromeStorage() {
  return chrome.storage.local.clear()
    .then(_ => Promise.all(Object.keys(DefaultStorage).map(k => chrome.storage.local.set({ [ `${ k }` ]: DefaultStorage[k] }))))
    .then(_ => undefined)
}


const chromeStorage = (key, refetching) => {
  if(!u.isobj(refetching)) {
    return chrome.storage.local.get([ key ])
      .then(d => d[ key ])
  }
  return chrome.storage.local.set({ [ `${ key }` ]: refetching })
    .then(_ => refetching)
    .catch(e => {
      u.le(`Could not store item ${ key } with chrome storage: ${ e }`)
      return refetching
    })
}


const bindChromeStorage = (property, store, setStore) => {
  const [ data, { _mutate, refetch } ] = createResource((_value, info) => chromeStorage(property, info.refetching), {
    storage: () => [ 
      () => store[property], 
      val => u.l('chromestorage setting', property, val()) || setStore(property, val()) || store[property],
    ]
  });
  ju.addStorageListener(property, refetch)
  return [data, refetch]
}


// Store creation
export function createJaxxerStore() {
  const initial = getDefaultStoreValue();
  const [ store, setStore ] = createStore(initial);

  const [_preferences, _setPreferences] = bindChromeStorage('preferences', store, setStore)
  const [_results,     _setResults]     = bindChromeStorage('results',     store, setStore)
  const [_pockets,     _setPockets]     = bindChromeStorage('pockets',     store, setStore)

  // Derived Stats
  createEffect(on(() => store.results, results => {
    setStore({
      stats: {
        games: results.length,
        wins: results.filter(r => r.amount > 0).length,
        winp: results.length ? results.filter(r => r.amount > 0).length * 100 / results.length : 0,
        balance: u.sum(results.map(r => r.amount)),
      }
    })
  }))

  // Derived Sessionstats
  createEffect(on(() => store.results, (results) => {
    let sessionResults = results.filter(r => r.stamp > store.sessionStats.stamp) 
    setStore({
      sessionStats: {
        games: sessionResults.length,
        wins: sessionResults.filter(r => r.amount > 0).length,
        winp: sessionResults.length ? sessionResults.filter(r => r.amount > 0).length * 100 / sessionResults.length : 0,
        balance: u.sum(sessionResults.map(r => r.amount)),
      }
    })
  }))

  // Add notifications
  /* dyanimcally add effects?
  for(tabled id of tabledids) {
    createEffect(on(() => store.pockets[tableid], (tablepocket) => ...))
  }
  */

  function toggleSound() {
    _setPreferences({ ..._preferences(), ...{ sound: !store.preferences.sound }})
  }

  function toggleExpand() {
    _setPreferences({ ..._preferences(), ...{ expand: !store.preferences.expand } })
  }

  function addResult(result) {
    _setResults(_results().concat(result))
  }

  function addPocket(tableid, pocket) { 
    setStore('pockets', tableid, store.pockets[tableid].length, pocket)
  }

  return [ store, setStore, { toggleSound, toggleExpand, addResult, addPocket } ]
}

