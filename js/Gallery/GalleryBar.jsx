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
import ReactDOM from 'react-dom';
import useEventCallback from '../useEventCallback';
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
const galleryBarStyles  = (theme)=>{
    return{
        bar_root:{
            padding:16, 
            paddingRight:16+2, // 10px for scrollbar moz
            display:'flex',
            background:'#1976d2', 
            
            zIndex:111,
            color:'white',
            top:0,
            left:0,
        },
        bar_absolute:{
            position:'absolute',
        },
        bar_stiky:{
            position:'sticky',
            boxShadow : theme.shadows(5),
        }

    }
}
const GalleryBar = React.forwardRef(function Base(props, ref) {
    const {sticky=true, classes, children, shadow=true} = props;
    const c = {
        [classes.bar_root]:true, 
        [classes.bar_stiky]:sticky, 
        [classes.bar_absolute]:!sticky, 

    };
    return <div id="bar_main" className={clsx(c)}  style={{   }} >esteoreiposeirpoesi</div>
     
});
export default withStyles2({ styles: galleryBarStyles })(GalleryBar);