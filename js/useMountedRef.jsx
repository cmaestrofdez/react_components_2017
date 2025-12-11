
import ReactDOM from 'react-dom';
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

// cuando el component se crea o se update
// el effect  el current es true.
// es un effect para meter en el 
// arbol de dependencias y llamar a otro effect y hacer una operacion
// esta mierda absurda se usa:

// const ismountedeRef = useMountedRef();
// const handleStupidRef = React.useCallback(()=>{},[ismountedeRef]);
// const handleRef = React.useCallback((instance)=>{
//     nodeRef.current = ReactDOM.findDOMNode(instance);
// }, [bmountedeRef]);

// como puedes ver esto NO es una capa de abstraccion. Es mas bien
// una capa de mierda que responde a alguna mierda empresarial


function useMountedRef(){
    const mountedRef = React.useRef(false);
    React.useEffect(()=>{
        mountedRef.current = true;
        return ()=>{
            mountedRef.current = false;
        }
    },[]);
}
export  {useMountedRef};