import { createEffect, createResource, Suspense } from 'solid-js';
import logo from '../assets/jagger_logo.png?no-inline'
import styles from '../styles/Header.module.css'
import { useJaxxerContext } from '../utils/context';
import u from '../lib/fjordutils'
import nosound from '../assets/nosound.png?no-inline'
import sound from '../assets/sound.png?no-inline'
import Switch from './Switch';
import ExpandSwitch from './ExpandSwitch';

  
function Header() {
  const { store, toggleSound, toggleExpand } = useJaxxerContext()

  return (  
    <div>
      <div class={styles.panel}>
        <div class={styles.header}>
          <Switch {...{
            officon: nosound,
            onicon: sound,
            id: 'soundswitch',
            checked: store.preferences.sound,
            change: toggleSound,
          }}></Switch>
          <ExpandSwitch {...{
            id: 'expandswitch',
            checked: store.preferences.expand,
            change: toggleExpand,
          }}
          ></ExpandSwitch>
          <div class={styles.logo} style={{ 
            'background-image': `url("${chrome.runtime.getURL('src' + logo)}")`
          }}></div>
        </div>
      </div>
      <div>CONTENT  </div>
    </div>
  );
}

export default Header;
