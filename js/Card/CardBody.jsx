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
import { withStyles2 } from '../styles/tinyStylesheetManager';
import clsx from 'clsx';
import {Typos} from './../typos'





const styleCardBody = (theme)=>{
    return {
        cardbody_root:{
            // display : 'flex', 
            marginRight:16,
            marginLeft:16,
            marginTop:8,
            marginBottom:8,
            
        },
        
    }
}
const CardBody = React.forwardRef(function Base(props, ref){
    const {
        component:Component='div', 
        primary:primaryText, 
        classes,  
        children, 
        ...rest} = props;
    return (<Component  className={clsx(classes.cardbody_root)}   ref={ref} {...rest}>
                {children}
            </Component>);
})


export  default withStyles2({styles:styleCardBody})(CardBody);