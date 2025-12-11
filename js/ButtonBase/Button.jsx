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

// https://github.com/mui-org/material-ui/blob/v4.x/packages/material-ui/src/ButtonBase/TouchRipple.js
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
import { Ripple } from './Ripple';
import { RippleManager } from './RippleManager';



const styleButton = (theme)=>{
    return{
        buttonbase_root:{
        
          overflow: 'hidden',
          position: 'absolute',
          position:'relative',
          display:'inline-flex',
          overflow:'hidden',
   
        },
        buttonbase_focusVisible:{
            
            
        },
        buttonbase_blursVisible:{
            
            
        }

    }
}
const ButtonBase = React.forwardRef(function Base(props, ref) {
    const {
        as :Component = 'button', 
        rippleDisable = true, 
        onFocusVisible ,className, classes, children, center,...rest} = props;
    const rippleManagerRef = useRef(null);
    
    
    const buttonRef = React.useRef(null);
    const [focusVisibleState, setFocusVisibleState] = React.useState(false);

    const handleClick = useCallback((event)=>{
        if(rippleDisable==true && focusVisibleState==true)
            rippleManagerRef.current.end();
    })
    const handleMouseDown = useCallback((event)=>{
        const rectContainer = buttonRef.current.getBoundingClientRect();
        if(rippleDisable==true && focusVisibleState==true)
            rippleManagerRef.current.start(event, rectContainer);
        
          
    })
 // activa y descativa el state focus, añade la referencia del boton
    // peimero tiene que saltar este evento para despues que salte el  handleMouseDown
    const handleFocus = React.useCallback((event) => {
        if (!buttonRef.current) {
            buttonRef.current = event.currentTarget;
            
        }
        setFocusVisibleState(true)
            buttonRef.current.focus();
       
        
        // console.log('focus',event, buttonRef.current)
        // if (onFocus) {
        //     onFocus(event)
        // }
    })
    const handleBlur = React.useCallback(event=>{
        if(focusVisibleState==true){
            if(onFocusVisible){
                onFocusVisible()
            }
            setFocusVisibleState(false);

        }
    })
    // console.log(focusVisibleState)
    
    const c = {
        [`${classes.buttonbase_focusVisible}`] : focusVisibleState,
        [`${classes.buttonbase_blursVisible}`] : !focusVisibleState,
        [`${classes.buttonbase_root}`]:true,
        
        
    }
    return (<Component
        className={clsx(c, className)}
        // onClick={handleClick}
        onBlur={handleBlur}
        onFocus={handleFocus}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        style={{
            

          
        }} 
        ref={buttonRef}
        {...rest}
        >

        <RippleManager center={center} ref={rippleManagerRef}></RippleManager>
        {children}
        
    </Component>)
});
 const Button = withStyles2({ styles:styleButton  })(ButtonBase)
export{Button}