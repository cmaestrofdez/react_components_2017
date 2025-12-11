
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
  import  ReactDOM from 'react-dom';
import { EventAwayListener } from './../EventAwayListener';
import setRef from '../setRef';
import useForkRef from '../useForkRef';

import { withStyles2 } from '../styles/tinyStylesheetManager';
import clsx from 'clsx';



const stylesBackdropModal= (theme)=>{
    return {
        root_back :{
            zIndex:-1,
            position:'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,.5)",
        
        }
    }
}



const BackdropModalBase =React.forwardRef(function Base(props, ref){
    const {classes, ...other} = props;
    return (<>
    
        <div ref={ref} className={clsx(classes.root_back)} {...other}>ss</div>
        
       
    </>);

});
const BackdropModal  = withStyles2({styles:stylesBackdropModal})(BackdropModalBase);


export {BackdropModal}