
import { onCleanup } from 'solid-js';
import u from '../lib/fjordutils';


const ju = {}
export default ju

ju.enableExtensionHotReload = _ => {
  const reloadInterval = setInterval(async _ => {
    try {
      await chrome.runtime.sendMessage({ ping: true });
    }
    catch(e) {
      clearInterval(reloadInterval)
      setTimeout(() => {
        window.location.reload()  
      }, 500);
    }
  }, 1000)
}

// Require special debounce because of the client cleanup
ju.debounce = (signalSetter, delay=1000) => {
  let timeout;
  onCleanup(_ => clearTimeout(timeout))
  return function debouncedSetter(value) {
    clearTimeout(timeout);
    timeout = setTimeout(() => signalSetter(value), delay);
  }
}
    
ju.addStorageListener = (storagekey, callback) => chrome.storage.onChanged.addListener(
  async changes => Object.keys(changes).find(k => k === storagekey) ? callback() : undefined)
