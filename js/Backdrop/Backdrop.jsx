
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
    Children,
  } from 'react';
import  ReactDOM from 'react-dom';
import  {withStyles2} from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { SvgIcon } from '../Box';
import {Typos} from './../typos'
import {Fade} from './../transitions/TransactionWrapper'



const styleBackdrop = (theme)=>{
        return {
            backdrop_root:{
                background:'rgba(0,0,0,.5)',
                position:'fixed',
                top:0,
                bottom:0,
                left:0,
                right:0,

            }
        }
}




const Backdrop = React.forwardRef(function Base(props, ref){
    const { 
        timeout=1500,
        open , 
        component:Component='div', 
        classes, 
        children,
        ...rest
    } = props;
    return <Fade timeout={timeout}  inProp={open}><Component className={clsx(classes.backdrop_root)}  ref={ref}>{children}</Component></Fade>  ;

})


const BackdropBase = {
    Backdrop:withStyles2({styles:styleBackdrop})(Backdrop), 
    
}
export{
    BackdropBase
}
