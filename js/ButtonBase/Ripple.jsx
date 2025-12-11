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

import ReactDOM from 'react-dom';
import { Grow } from './../transitions/TransitionBase'
import useEventCallback from '../useEventCallback';
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { TransitionGroup } from 'react-transition-group';

function computeXY(x ,y, w, h){
    return {xpos : x - w / 2, ypos:y - h / 2}
}
const duration=500;
const styleRipple = (theme) => { 
    return{
        rippleActive_root:{
            background:'orange',
        },
        rippleActive: {
            // opacity: 0.3,
           //  transform: 'scale(1)',
            animation: `keyframes-mui-ripple-enter-0-2-3 ${duration}ms ease`,
          //   transition:'transform 600ms ease 0'
        },
        rippleInActive: {
            opacity: 0.7,
            transform: 'scale(0)',
            animation: `keyframes-mui-ripple-exit-0-2-4  ${duration}ms ease `,
        },
        '@keyframes mui-ripple-enter': {
            '0%': {
                transform: 'scale(0)',
                opacity: 0.31,
            },
            '100%': {
                transform: 'scale(1)',
                opacity: 0.63,
            },
        },
        '@keyframes mui-ripple-exit': {
            '0%': {
                transform: 'scale(1)',
                opacity: 0.1,
            },
            '100%': {
                transform: 'scale(0)',
                opacity: 0.3,
            },
        },
        
    
    }
    

}
const RippleBase =React.forwardRef(function Base(props, ref) {
    
    const {onExited,  classes,  x, y, w, h, className, timeout=duration, in:inProp, id}= props;
     // console.log("inProp",props)
     const [exitAnimation, setExitAnimation]=useState(false);
     // console.log(className)
    const  {xpos, ypos} = computeXY(x,y,w, h);

    useEffect(()=>{
        
        // aqui la clave es llamar a onExited depues de montar el component,
        // de lo contrario el componente seguira montado.
        // si se usa TransitionGroup y se llama onExited el component automaticamente se
        // quitara del state del ripplemanager dado que se desmontara.
        if( !inProp){
            // cuando cambia la inProp, el effect es llamado.
            // y entoces espera timeout para llamar a onExited que
            // se encarga de unmounted este compoenten

            setExitAnimation(true)
            // llama a transaction group para desmontar este compoenente
            const timerid =   setTimeout( onExited, timeout)
            return ()=>{clearTimeout(timerid)}
        }
      },[onExited, timeout, inProp])
      
    //   const styleColorNoExit= {
        
    //   }
    //   const styleColorExit= {
        
    //   }
    //   const styleColor = exitAnimation?styleColorExit :styleColorNoExit;
      const c={
        [`ripple-active`]:!exitAnimation,
        [`ripple-inactive`]:exitAnimation,
        [`ripple`]:true, 
      }
      return(
        
        <span  className={ clsx(c)} style={{
            
            top:`${ypos}px`,  
            left:`${xpos}px`,
            position:'absolute',
            
            
            width:`${w}px`, 
        height:`${h}px`}}></span>
            
            )
});
const Ripple =  withStyles2({ styles: styleRipple })(RippleBase)
export { Ripple };