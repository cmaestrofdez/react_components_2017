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
    useMemo,
  } from 'react';
  
import ReactDOM from 'react-dom';
import useEventCallback from '../useEventCallback';
import  useForkRef from './../useForkRef'

import { withStyles2, createUseStyles } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { useImperativeHandle } from 'react';
import { TransitionGroup } from 'react-transition-group';

import { easing_enum } from '../transitions/transitions';





const styleRipple = (theme)=>{
    return {
            ripple_element_root:{
                
                overflow:'hidden',
                position:"absolute",
            }, 
            rippleEnter : {
                backgroundColor:'yellow',
                animation : 'ripple-enter',
                animationDuration: '700ms',
            },
            rippleExit : {
                
                animation:'ripple-exit',
                animationDuration:'700ms'
                
            },
           
    }
}
const duration=500;
const RippleBase = React.forwardRef(function Base(props, ref) {
    const {in:inProp, onExited,pos, timeout=duration, onDuration, classes}=props;
    const [exitAnimation, setExitAnimation]=useState(false);
    const noderef = useRef(null)
    const [rectRipple, setRectRipple] = useState({});
    const {x, y ,hip } = pos;


    const onDurationMemo = useMemo(onDuration, [onDuration])

    useEffect(()=>{
        console.log("RIPPLE!", props)
        if(!inProp){
            //cambia inmediatamente, despues espera hasta que el time out llama a  onExited 
            setExitAnimation(true)

            let timeoutDurationId;
            // ejecuta duration / 10 tics y se para despues de duration ms
            if(onDuration && typeof onDuration==='function'){
                timeoutDurationId= setInterval(()=>{
                    onDuration()
                } ,duration/10)    
            }
            
            //  cuando doy super rapido al final hay algun span que no funciona... quizas sea porque algun event es clickado sobre el propio span , hay que mirar como se hace transparente ese elemento al 

            //  falla el overflow no se que puede serializeFetchParameter.
            //  tp entiendo bien el pulsate, no se como detectar el gesto
            const timeoutid = setTimeout(()=>{
                if(timeoutDurationId)clearInterval(timeoutDurationId);
                onExited()}, duration)
             return ()=>{clearTimeout(timeoutid )}
        }
    },[inProp, onExited, timeout])
    useEffect(()=>{
         //console.log(noderef.current.getBoundingClientRect())
        setRectRipple(noderef.current.getBoundingClientRect());
    },[])
    
    const c = {
         [classes.ripple_element_root]:true,
         [classes.rippleEnter]:!exitAnimation,
         [classes.rippleExit]:exitAnimation,

    }
    console.log( c )
    
    return (<span ref={noderef} className={clsx(c)} style={{
        
        top:`${y-hip/2}px`,
        left:`${x-hip/2}px`,
        width:`${hip}px`,
        height:`${hip}px`,
        borderRadius:'50%',
        
    }} >{exitAnimation?"exit":"pulsate"}</span>)

})

const Ripple  = withStyles2({styles:styleRipple})(RippleBase)

export{
    Ripple
}