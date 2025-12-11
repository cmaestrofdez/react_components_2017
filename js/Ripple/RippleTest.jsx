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
import {RippleArea} from './RippleArea'
import {IconButton} from './../ButtonBase/IconButton'




















function  useRipple({nodeRef, disabled, center}){
    // TODO
    
    
    // +tengo que decidir como quiero retornar los componentes...si usando una instancia o desglosandlo en el returm
    const [rectParent, setRectParent] = useState({})
    useEffect(()=>{
        setRectParent(nodeRef.current.getBoundingClientRect())
       
    },[nodeRef])
    return{area:<RippleArea center={center} rectParent={rectParent}></RippleArea>}
}

    

const styleMiTEST = (theme)=>{
    return {
        srtle_mi_root:{
            height:126,
            width:126,
            background:'yellow',
            '& :hover':{
                miototot:"sss"
            }
        },
        '@keyframes ripple_enter': {
            '0%': {
                transform: 'scale(0)',
                opacity: 0.31,
            },
            '100%': {
                transform: 'scale(1)',
                opacity: 0.63,
            },
        },
    }
}

const MiTEST = (props)=>{
    const {classes} = props;
    console.log(classes)
    return<div className={clsx(classes.srtle_mi_root)}>s</div>}
const MiTestImpl = withStyles2({styles:styleMiTEST})(MiTEST)


















const styleMiTEST2 = (theme)=>{
    return {
        styleMiTEST2_mi_root:{
            height:126,
            width:126,
            background:'blue',
            '& :hover':{
                miototot:"sss"
            }
        },
        miotro_clx:{
            background:'blb',
        },
        '@keyframes styleMiTEST2_ripple_enter': {
            '0%': {
                transform: 'scale(0)',
                opacity: 0.31,
            },
            '100%': {
                transform: 'scale(1)',
                opacity: 0.63,
            },
        },
    }
}

const clxss = createUseStyles((theme)=>{
    console.log()
    return  {
        kikikiki:{
            
            position:'relative',
            height:'100px',
            width:'100px',
            margin:16,
            
            // transition:'box-shadow 100ms ease 0',
            transition: 'box-shadow .5s ease-in-out',
            '&:hover':{
                backgroundColor:'white',
                cursor:'pointer',
                boxShadow:theme.shadows(5),
            },
            '&:active':{
                backgroundColor:'yellow',
                cursor:'pointer',
                boxShadow:theme.shadows(8),
            },
            '&::after':{
                content: " '' ",
                
                // background: 'black',
                height: '100%',
                width: '100%',
                 top:'-50%',
                 left:'-50%',
                 
                 transform: 'translate(50%,50%)',
                backgroundColor:'transparent',
                 position: 'absolute',
                 filter: 'blur(1px)',

display: 'inline-block',
                
            }
        }
    }
})
const MiTEST2 = (props)=>{
    const {classes} = props;
    const cls =clxss(); 
    
    
    console.log(cls)
    return<div  className={clsx(cls.kikikiki)}>sesererseres</div>
}
// const MiTestImpl2 = withStyles2({styles:styleMiTEST2})(MiTEST2)













const clasesCuidadoQueCuadosehaceDinamicoNoEsRendirezadoenlastyleshhet = createUseStyles((theme)=>{
    return {
        miusestyle:{
            backgroundColor:"transparent",
            border:'3px solid  black',
            '&:active':{
                backgroundColor:'fucsia',
                cursor:'pointer',
                boxShadow:theme.shadows(8),
            },
    
        },
        
        '@keyframes ripple_enter': {
            '0%': {
                transform: 'scale(0)',
                opacity: 0.31,
            },
            '100%': {
                transform: 'scale(1)',
                opacity: 0.63,
            },
        },
        '@keyframes example' :{
            'from': {
                backgroundColor:'yellow',
                opacity:1},
            'to' :{
                backgroundColor:'yellow',
                opacity:.1}
          }
    }
},3)


function  useRipple1(nodeRef){}
const RippleTest  = React.forwardRef(function Base(props, ref) {
    const nodeRef = useRef(null)
    const theref = useRef(null)
    
    
    const {area} = useRipple({nodeRef:nodeRef, disabled:true, center:false});
    
    
    return(<div style={{height:'200px', width:'200px'}} ref={nodeRef}>
            {area}
    </div>)
    
})

export {RippleTest};