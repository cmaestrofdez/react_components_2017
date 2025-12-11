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
import { Button } from './Button';
import { isNumber } from 'lodash';
import {SvgIcon} from './../SvgIcon/SvgIcon'
import { end } from '@popperjs/core';


 const styleButtonContained = ({typography, ...theme})=>{
    
    console.log()
    
    

    return {

        button_contained_root:{
            color:'white',
            background:'rgb(220, 0, 78)',
            
            alignItems:'center',
            minWidth:'64px', //  el tamaño del button es dependiente del padding y del fontSize

            //esta es la typografia de base ...pero 
            ...typography.variants.body1,
            // aqui añado caracteristicas
            letterSpacing:'1px', // si no esto produce que se vaya un poco a la izq
            fontWeight:500,
            textTransform:'uppercase',


        },
        button_contained_elevation_sm:{
             boxShadow: theme.shadows(2)
        },
        button_contained_elevation_md:{
             boxShadow: theme.shadows(4)

        },
        button_contained_borderRadius_sm:{
            borderRadius:'3px'
        },
        button_contained_borderRadius_md:{
                borderRadius:'4px'
        },
        button_contained_borderRadius_lg:{
            borderRadius:'6px'
    },
        button_contained_elevation_lg:{
             boxShadow: theme.shadows(8)
        },
        button_contained_size_sm:{
            fontSize:`${typography.pxToRem(13)}`,
            padding:'4px 5px',
            
       },
       button_contained_size_md:{
            fontSize:`${typography.pxToRem(14)}`,
            padding:'8px 12px',
            
       },
       button_contained_size_lg:{
            fontSize:`${typography.pxToRem(15)}`,
            padding:'12px 20px',
            
       },
       button_contained_start_padding:{ // used when endIcon is not undefinied, add padding to left side
        
            paddingLeft:'12px 10px 12px 1px',
       },
       button_contained_end_padding:{ // used when startIcon is not undefinied, add padding to right side
            // paddingRight:'16px',
            padding:'12px 26px 12px 8px',
            fontSize:`${typography.pxToRem(15)}`,
       }

    }
    
    
 }
//  TODO:  functiona las proiedades heredadas
 const ButtonContainedBase = React.forwardRef(function ButtonContainedBase(props, ref) {
     const { classes,
             color="primary", 
            startIcon = undefined,
            endIcon = undefined,
            medIcon = null,
            disable =false,
            center=false,  
            elevation = 'sm', // 'md', 'lg', 'none'
            outline=false, 
            size='md',
            className,
            children,
            borderRadius=undefined,
            ...rest
         } = props;
            
    const c = {
         [classes.button_contained_root]:true,
         [classes[`button_contained_elevation_${elevation}`]]:elevation?true:false, 
         [classes[`button_contained_size_${size}`]]:startIcon===undefined?true:false,   
         [classes[`button_contained_start_padding`]]:endIcon,   
         [classes[`button_contained_end_padding`]]:startIcon,   
         [classes[`button_contained_borderRadius_${borderRadius}`]]:borderRadius!==undefined?true:false,   
         
    }
        const startIconToRender = startIcon !== undefined ?
            <span style={{display:"flex"}}>{startIcon}</span>:null
        const endIconToRender = endIcon !== undefined ?
            <span style={{display:"flex"}}> <SvgIcon size={"medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon> </span>:null

            // TODO:
            //     como colocarr en el medio el puto bton
            
              
            
                // hacer distintos sizes del icon button
                // hacer el outline hay que hacer un Outlinebutton
                // LinkButton


            
                
                



     return (<Button className={clsx(c, className)} center={center} {...rest}>
         {startIconToRender}
        
            {children}


            

        
        {endIconToRender}
     </Button>)
  });
  const ButtonContained = withStyles2({ styles:styleButtonContained  })(ButtonContainedBase);
 
  export {
      ButtonContained
  }