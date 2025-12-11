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
import { createTypography } from './createTypography';
import {shadows} from './shadows'
import {transition} from './transitions/transitions'


const dims = {
    xs:0,
    sm:600,
    md:960,
    lg:1280,
    xl:1920,
}

const colordebugdims = {
    xs:'blue',
    sm:'red',
    md:'green',
    lg:'pink',
    xl:'orange',
}
const  breakpoints = {
            keys:['xs', 'sm', 'md', 'lg', 'xl'],
            colorDebug :colordebugdims, 
        dimsize:dims,
        up:(dimvalue)=>{
            return `@media (min-width:${dims[dimvalue]}px)`
        }
    
}
export {breakpoints}


function shadow(shadows){
    const s =  Array.isArray(shadows)  ? shadows.length : 0;
    
    return (idx)=>{
        if(idx>s){
            return shadows[s-1];
        }else if(idx<0){
            
            return shadows[0];
        }
        return shadows[idx];
    }
}

const themes = (name) => {
  
 
  return {
      name:name?name:"",
      breakpoints:breakpoints,
      transitions:transition,
      typography:createTypography(),
      shadows:shadow(shadows), 
      colors:{
            b00:"#111111",
            // TODO: hay que descomponenr el rgba tomar el a y obtener el float y reducirlo 
            lightColor:({r, g, b, a})=>{ return (`rgba(${r},${g}, ${b}, .1})`)}
      },

       
  }
}


// const selectTheme = themes( "selectTheme");
// const ThemeContext = React.createContext(selectTheme);
export  {
    // selectTheme, 
    // ThemeContext,
     themes}
