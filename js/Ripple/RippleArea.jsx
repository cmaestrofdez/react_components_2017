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
import {Ripple} from './Ripple'




const RippleManager = React.forwardRef(function Base(props, ref) {
    const {center =false} = props;
    const [rippleState , setRippleState]=  useState([])
    // se necisita debido que aue react necetista el iterador para el TranstionGroup
    const counterRipple=  useRef(0)
    const start = React.useCallback((event, rect)=>{
        // const pos = {x:event.pageX - rect.x,  y:event.pageY - rect.y}
      
        // el contenedor esta en abolute... recalibramos la coords
        let pos = {x:event.pageX - rect.x ,  y:event.pageY - rect.y}
        let hip , x, y;
        const { x:xposRect, y:yposRect,  left, bottom, top, right,  width , height } = rect;
        if(center===true){
            x = (right - left )/2 - xposRect;
            y = (bottom - top )/2 - yposRect;
            hip = Math.max(width, height);
            hip = Math.sqrt(width**2+height**2)*.5 ;
            console.log(x, y, hip, pos)
            pos = {x, y, hip}
        }else{
            x = event.pageX - xposRect;
            y = event.pageY - yposRect;
            hip = Math.max(width, height);
            hip = Math.sqrt(width**2+height**2)*1.2 ;
            pos = {x, y, hip}

        }


        //console.log(pos, rect)
        setRippleState((oldState)=>[...oldState,<Ripple pos={pos} onDuration={()=>{
        //    console.log("durations")
        }} key={counterRipple.current++}/>])
        
        
    })
    const end = React.useCallback((event)=>{
        // console.log( "RippleManager ::end")
        setRippleState((olds)=>{
            if(olds.length>0){
                return olds.slice(1)
            }
            return olds;
        })
    },[])
    const pulsate = React.useCallback((event)=>{
    //    console.log( "RippleManager ::pulsate")
    })
    React.useImperativeHandle(ref, ()=>({start, end, pulsate}), [start, end, pulsate])
    
    return (<TransitionGroup  component={null}    exit= {true}>{rippleState ? [...rippleState] : null }</TransitionGroup>)
})








const RippleAreaBase = React.forwardRef(function Base(props, ref) {
    const {
        as:Component = 'div',
        center,
        classes,
        children, 
        rectParent // aqui entra el parent dimesions.
    } = props;
    const rippleManagerRef = useRef(null)
    const handleClick = React.useCallback((event)=>{
        
         rippleManagerRef.current.end(event)     
    })
    const handleDown = React.useCallback((event)=>{

        
        rippleManagerRef.current.start(event,rectParent)   
        
        
    })
  
    
    

    return (<Component 
        id={"rippleAreaBase"}
        // className={clsx(classes.mimi )} 
        onClick={handleClick} 
        onMouseDown={handleDown} 
        style={{height:`${rectParent.height}px`}}><RippleManager center={center} ref={rippleManagerRef}>{children}</RippleManager></Component>)
})

const stly = ()=>{return{
    mimi:{
        color:'blue'
    },
 
}}
const RippleArea  = withStyles2({styles:stly})(RippleAreaBase)



export{
    RippleArea 
}