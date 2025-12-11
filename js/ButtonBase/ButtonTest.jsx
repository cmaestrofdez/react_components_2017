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
import { ButtonContained } from './ButtonContained';
import { Button } from './Button';
import {SvgIcon} from './../SvgIcon/SvgIcon'
import {TestSvgIcon } from './../SvgIcon/TestSvgIcon'
import {IconButton} from './IconButton'
import { OutlineButton } from './OutlineButton';



const ButtonContainedTest = ()=>{
    
    return (<>
    <div style={{padding:'30px'}}></div>
    <div style={{padding:'30px', display:'flex'}}>
    <OutlineButton style={{marginLeft:'10px'}} borderRadius={"sm"} disabled>SUBSCRIBE</OutlineButton>
    <OutlineButton style={{marginLeft:'10px'}} >SUBSCRIBE</OutlineButton>
    <OutlineButton borderRadius={"md"} style={{marginLeft:'10px'}} >SUBSCRIBE</OutlineButton>
    <OutlineButton borderRadius={"md"} style={{border:'1px solid blue', color:'blue', marginLeft:'10px'}} >SUBSCRIBE</OutlineButton>
    </div>
    

    
    <div style={{padding:'30px', display:'flex'}}>
    <OutlineButton size={'sm'} borderRadius={"md"} style={{marginLeft:'10px'}}  disabled>SUBSCRIBE</OutlineButton>
    <OutlineButton size={'md'} borderRadius={"md"} style={{marginLeft:'10px'}} >SUBSCRIBE</OutlineButton>
    <OutlineButton size={'lg'} borderRadius={"md"} style={{marginLeft:'10px'}} >SUBSCRIBE</OutlineButton>
    
    </div>

    <div style={{marginLeft:'10px'}}></div>
    <IconButton>
    
    </IconButton>
    <div style={{padding:'10px'}}></div>
    <ButtonContained 
    borderRadius={'sm'}
    size={"sm"} miaaa={""} className="estto es la class name"  id="btn_containerd">PULSATE</ButtonContained>
    <div style={{padding:'10px'}}></div>
    <ButtonContained size={"md"} miaaa={""} className="estto es la class name"  id="btn_containerd">PULSATE</ButtonContained>
    <div style={{padding:'10px'}}></div>
    <ButtonContained 
    borderRadius={"sm"}
    style={{}}
        startIcon = {<SvgIcon  style={{fill:'white'}} size={"medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>}
        size={"lg"} miaaa={""} className="estto es la class name"  id="btn_containerd">PULSATE</ButtonContained>

<div style={{padding:'10px'}}></div>

<ButtonContained 
    borderRadius={"sm"}
    style={{}}
        startIcon = {<SvgIcon  style={{fill:'white'}} size={"medium"}>
        <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"></path>
        </SvgIcon>}
        size={"lg"} miaaa={""} className="estto es la class name"  id="btn_containerd1">save</ButtonContained>
    
    
    
    </>
    )
};


const ButtonPlainTest = ()=>{
    return (<>
    <Button />
    
    
    </>
    )
};
const ButtonTest = ButtonContainedTest;

export { ButtonTest }
