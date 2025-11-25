
const Config = {
  IDLastBackup: 'jaxxerlastbackup',
}


function enableHotReload() {
  let currentmod = undefined;

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if(message.ping) {
      return
    }
  })

  const reloadInterval = setInterval(async () => {
    let lastmod = await fetch('http://localhost:8765/')
      .then(response => response.text())
      .catch(e => console.log('Failed to fetch: ', resource, e))
    if(!lastmod) {
      return
    }
    lastmod = JSON.parse(lastmod).lastmod
    if(!currentmod) {
      currentmod = lastmod
    } else if(lastmod > currentmod) {
      clearInterval(reloadInterval)
      await chrome.runtime.reload()
    }
  }, 500);
}

function backupStorage() {
  let lastbackup = chrome.storage.local.get([Config.IDLastBackup])

}


function init() {
  enableHotReload()
  backupStorage()
  console.log('===== JAXXER SERVICE WORKER INITIALIZED =====')
}

chrome.runtime.onStartup.addListener(init())

