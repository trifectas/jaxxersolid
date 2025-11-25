import styles from '../styles/ExpandSwitch.module.css'
import { useJaxxerContext } from '../utils/context';

function ExpandSwitch(props) {
  const { store } = useJaxxerContext()
  
  return <>
    <div>
      <label class={styles.expandswitch}>
        <input id={props.id} 
              type="checkbox" 
              checked={typeof props.checked == 'function' ? props.checked() : props.checked}
              on:change={props.change} />
        <span class={styles.slider}></span>
      </label>
    </div>
  </>;
}

export default ExpandSwitch;
 