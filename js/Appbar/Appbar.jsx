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

const  styleAppbar = (theme)=>{
    let elevations = {};
    [... Array(13).fill().map((_, index) => elevations[`appbar_root_shadow_${index}`]={boxShadow:theme.shadows(index)})]
     
    return {
        
        appbar_root :{
            
            
            width:'100%',      
            display:'flex',
            backgroundColor: '#1976d2',
            boxSizing:"border-box",
            flexShrink:0,
            padding:16, 

        }, 
        appbar_root_dense :{
            padding:6, 
        },
        
        appbar_root_shadow :{
          boxShadow : theme.shadows(3),
        },
        
        appbar_root_fixed :{
            position:'fixed',
            top:0, 
            right: 0, 
            left:'auto'
        }, 
        appbar_root_absolute :{
            position:'absolute',
            top:0, 
            right: 0, 
            left:'auto'
        }, 
        appbar_root_sticky :{
            position:'sticky',
            // position: '-webkit-sticky', /* Safari */
            top:0, 
            right: 0, 
            left:'auto'
        }, 
        ...elevations
    }
}
const Appbar = React.forwardRef(function Base(props, ref) {
    const {
        component : Component = 'div' , 
        dense  = false, 
        classes,  
        children, 
        elevation , 
        position = 'fixed', 
        ...rest
    } = props;


    const c = {
         [classes[`appbar_root_${position}`]]:true,
         [classes[`appbar_root_shadow_${elevation}`]]: elevation ? true : false,
         [classes[`appbar_root_dense`]]: dense ? true : false,
         
    }
    
   return <Component className={clsx(classes.appbar_root,  c)}  ref={ref} {...rest} >{children}</Component>
})




// https://github.com/mui-org/material-ui/blob/554e7dce0cd96a4f9ef1924b41a3ce530cb433ae/packages/material-ui/src/useScrollTrigger/useScrollTrigger.js
// https://github.com/mui-org/material-ui/blob/554e7dce0cd96a4f9ef1924b41a3ce530cb433ae/packages/material-ui/src/useScrollTrigger/useScrollTrigger.js
// https://github.com/mui-org/material-ui/blob/554e7dce0cd96a4f9ef1924b41a3ce530cb433ae/packages/material-ui/src/SwipeableDrawer/SwipeableDrawer.js
export default withStyles2({ styles: styleAppbar })(Appbar);