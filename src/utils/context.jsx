import { createContext, useContext } from 'solid-js';
import { createJaxxerStore } from './store';


const JaxxerContext = createContext({})

export function JaxxerContextProvider(props) {
  const store = createJaxxerStore()
  return (
    <JaxxerContext.Provider value={store}>
      {props.children}
    </JaxxerContext.Provider>
  )
}

export function useJaxxerContext() {
  const [ store, _setStore, methods ] = useContext(JaxxerContext);
  return { store, ...methods };
}



