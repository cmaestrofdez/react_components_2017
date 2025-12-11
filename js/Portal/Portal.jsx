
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
import { EventAwayListener } from './../EventAwayListener';
import setRef from '../setRef';
import useForkRef from '../useForkRef';

const useEffectEnhacement = typeof 'window' !== 'undefined' ? React.useLayoutEffect : React.useEffect;
//  esto a lo mejor ayudo un poco :https://blog.logrocket.com/learn-react-portals-by-example/
// usa un estado para cuardar la referecia exterior. ed, el padre.
// este estado es actualizado dos veces... en el primer init compoentn antes de que se monte
// y despues usando el efecto cuando se monta el div padreel estado es cargador con la referecia

  const Portal =React.forwardRef(function Base(props, ref){
    const {children, 
        container, 
        onRender, 
        disabled,
        disablePortal=true} = props;
    const refContainer = useRef(null);
    // este state almacena el nodo como tal... NO es una referencia
    const [mountedRoot, setMountedRoot] = useState(null)
    // no es posible tener un mountedroot state cargado con algo si hacer useForkRef y el setRef
    const handleRef = useForkRef(children.ref, ref);
    // cada vez que cambia el ref superior el setRef copia uno en el otro
    useEffectEnhacement(() => {
      setRef(ref, mountedRoot);
    }, [ref])
  
    useEffectEnhacement(()=>{
         
        if(container!==undefined && container){
          setMountedRoot(container.current)
        }else if(!container){
           setMountedRoot(document.body)
        }
    },[ container] )
    useEffect(()=>{
      
        // este render se llamara dos veces,la primera por que el comp se monta
        // y la segunda si el mountedRoot es cambiado ...
        if(onRender){
            onRender();
        }
     
    }, [mountedRoot])
    if(disablePortal){
      if (React.isValidElement(children)) {
        return React.cloneElement(children, { ref: handleRef })
      }
    }
    return  <>{mountedRoot && ReactDOM.createPortal(children, mountedRoot)}</>

    //   
  })
  
  export{
    Portal
  }