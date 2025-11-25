
import { render } from 'solid-js/web'
import u from './lib/fjordutils'
import ju from './utils/jaxxerutils'
import Config from './utils/configuration'
import './styles/common.css'
import './styles/normalize.css'
import './styles/app.css'
import { JaxxerContextProvider } from './utils/context'
import Header from './components/Header'
import Panel from './components/Panel'
import { onMount } from 'solid-js'
import 'uno.css'

function App() {

  onMount(async _ => {
    ju.enableExtensionHotReload()
    chrome.storage.local.getKeys()
      .then(ks => Promise.all(ks.map(k => chrome.storage.local.get([k]))))
      .then(d => u.l('CHROME STORAGE CONTENTS:') || d.forEach(property => u.l(property)))
  })

  return (
    <JaxxerContextProvider>
      <Header />
      <Panel />
    </JaxxerContextProvider>
  )
}


u.lp('===== JAXXER INITIALIZING =====')

document.body.insertAdjacentHTML('afterbegin', `<div id="${Config.CSS.IDRootElement}"></div>`)
render(() => <App />, document.getElementById(Config.CSS.IDRootElement))

u.lp('===== JAXXER RENDERED =====')
