
/* eslint-disable */
import React, {
    useLayoutEffect,
    useEffect,
    useRef,
    useState,
    useCallback,
    useReducer,
    useContext,
    forwardRef,
  } from 'react';
  import  ReactDOM from 'react-dom';
import { EventAwayListener } from './EventAwayListener';

  
//  esto a lo mejor ayudo un poco :https://blog.logrocket.com/learn-react-portals-by-example/
// usa un estado para cuardar la referecia exterior. ed, el padre.
// este estado es actualizado dos veces... en el primer init compoentn antes de que se monte
// y despues usando el efecto cuando se monta el div padreel estado es cargador con la referecia
  const Portal =(props)=>{
    const {children, 
        container, 
        onRender, 
        disablePortal=true} = props;
    const refContainer = useRef(null);
    const [mountedRoot, setMountedRoot] = useState(null)
    useEffect(()=>{
        setMountedRoot(container|| document.body)
    }, [container])
    useEffect(()=>{
        // este render se llamara dos veces,la primera por que el comp se monta
        // y la segunda si el mountedRoot es cambiado ...
        if(onRender){
            onRender();
        }
     
    }, [mountedRoot])
    
    return  <>{mountedRoot && ReactDOM.createPortal(children, mountedRoot.current)}</>

    //   
  }
  
  export{
    Portal
  }