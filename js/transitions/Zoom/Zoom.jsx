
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
import { EventAwayListener } from './../../EventAwayListener';

import useForkRef from '../../useForkRef';

import { Transition } from 'react-transition-group';
import useEventCallback from '../../useEventCallback';
import { withStyles2 } from './../../styles/tinyStylesheetManager'
import clsx from 'clsx';
import { reflow } from '../../reflow';
import { transition, easing_enum, duration_enum } from '../transitions';

import { Grid} from '../../gridflex';
import {Typos} from '../../typos'

const stylesTransitions = {}



const Zoom = React.forwardRef(function Base(props, ref) {
    const { inProp ,  timeout= 500,
        
        onEnter ,
        onEntered,
        onEntering,
        onExit, 
        onExited,
        onExiting, 
        addEndListener,
        appear,
        children} = props;
    const nodeRef = React.useRef(null);
    const wrapperRef = React.useRef(null);
    const handleRef = useForkRef(ref,  nodeRef );
    const normalizeCallback =(cb)=>(node, isAppearing)=>{
        
        if(cb){
            if(isAppearing===undefined){
                cb(nodeRef.current)
            }else{
                cb(nodeRef.current, isAppearing)
            }
        }
    }
    const handleEnter= normalizeCallback((node,isAppearing)=>{
        // console.log(nodeRef.current, node)
        node.style.setProperty('transform',`scale(1)`)
        if(onEnter )onEnter()
    })
    const handleEntered= normalizeCallback((node,isAppearing)=>{
        if(onEntered)onEntered()
    })
    const handleEntering= normalizeCallback((node,isAppearing)=>{
        if(onEntering)onEntering()
    })
    
    const handleExit= normalizeCallback((node,isAppearing)=>{
        node.style.setProperty('transform',`scale(.20)`)
        if(onExit )onExit()
    })
    const handleExited= normalizeCallback((node,isAppearing)=>{
        if(onExited)onExited()
    })
    const handleExiting= normalizeCallback((node,isAppearing)=>{
        if(onExiting)onExiting()
    })
    
    return (<Transition in={inProp} timeout={timeout} 
        appear={appear}
            onEnter={handleEnter} 
    addEndListener={addEndListener}
            onEntered={handleEntered}
            onEntering={handleEntering}
            onExit={handleExit}
            onExited={handleExited}
            onExiting={handleExiting}
            >
        {(state, childProps)=>{
            const tx  = transition(['transform'], {duration: timeout, easing : easing_enum.easeInOut});
            const transtionsParam = {transition:`${tx}`}
            
            return (
                React.cloneElement(children,{
                    style:{
                         visibility: state==='exited' && !inProp ? 'hidden' : undefined, 
                         transform:'scale(0)',
                         ...transtionsParam,
                        ...children.props.style,

                    },

                    ...childProps,
                    ref:handleRef
                })
            )
        }}

    </Transition>);

});




const Zoom_Test = () => {
    const [show, setShow] = useState(false);
    
    const ref = useRef();
    const stylesIn= {display:'block', maxHeight:'100px'  , background:"#f1f1f1"};
    const stylesOut= {display:'block', maxHeight:'00px'};
    const styles = show ? stylesIn : stylesOut;

    return (<>
        <button style={{
            
            fontFamily:"Metropolis sans-serif",
            fontSize:'16px',
            color:"white", padding:'8px', background:"rgb(220, 0, 78)"}} onClick={() => setShow(!show)}>SHOW Zoom</button>
        <Zoom inProp={show} timeout={300}>
              <Grid container  style={{height:"100px",width:'100px', background:"orange"}}>
                <Grid xs={12} md={12}   >
                <Typos  typeVariant={"body2"}> Lorem ipsum dolor </Typos>
                    
                    
                </Grid>
            </Grid>
             
        </Zoom>
    
    </>)
}
export {
    Zoom,
    Zoom_Test};
