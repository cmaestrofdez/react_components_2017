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
import { withStyles2 } from '../styles/tinyStylesheetManager';
import clsx from 'clsx';
import useEventCallback from '../useEventCallback';
import {Link } from './../Link/Link'

const stylePathListSeparator = (theme)=>{
    return{

        stylePathListSeparator_root:{
            diplay:'flex',
            padding:6, 
            margin:6,
            backgroundColor:'rgba(0,0,0,.1)',
        },
        
    }
}
const PathListSeparatorBase  =(props)=>{
    const { classes, 
        
        as : Component = 'span',
        ...rest} = props;
        const styles = {
            diplay:'inline-flex',
            padding:'1px 4px', 
            borderRadius:'3px',
            backgroundColor:'rgba(0,0,0,.07)',
            margin:'0 6px',
            fontSize:'12px',
            fontWeight:'600',
            cursor:'pointer',
            
        }
    
    return <Component  aria-hidden={true}  style={styles} classes={clsx(classes.stylePathListSeparator_root)}  {...rest}>{"..."}</Component>;
}



const  PathListSeparator = withStyles2({ styles:stylePathListSeparator  })( PathListSeparatorBase);
export {PathListSeparator}
