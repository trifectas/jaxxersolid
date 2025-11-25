import styles from '../styles/Switch.module.css'

function Switch(props) {
  return <>
    <div>
      <label class={styles.switch} style={{ 
          '--switch-on-icon': `url("${chrome.runtime.getURL('src' + props.onicon)}")`,
          '--switch-off-icon': `url("${chrome.runtime.getURL('src' + props.officon)}")`,
          }}>
        <input id={props.id} 
              type="checkbox" 
              checked={typeof props.checked == 'function' ? props.checked() : props.checked}
              on:change={props.change} />
        <span class={styles.slider}></span>
      </label>
    </div>
  </>;
}

export default Switch;
 