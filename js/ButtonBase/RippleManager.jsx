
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
import { TransitionGroup } from 'react-transition-group';
import {Ripple} from './Ripple'

const styleRippleManager = (theme) => {
    return{
        styleRippleManager_root:{
            background:"dd"
        }
    }
 }
const RippleManagerBase = React.forwardRef(function Base(props, ref) {
    const { center = false  } = props;
    const [ripplesState, setRippleState] = useState([]);
    const rippleCounter = useRef(0);
    const startTimer = useRef(null);
    
    const start = React.useCallback((event, rect) => { 
         
         let hip , x, y;
        const { x:xposRect, y:yposRect,  left, bottom, top, right,  width , height } = rect;
        
        if(center){
            x =  (right - left) / 2 - xposRect;
            y = (bottom-top) / 2 - yposRect;
            hip = Math.max(width, height);
            hip = Math.sqrt(width**2+height**2)*.5 ;
        }
        else{
            x = event.pageX - xposRect;
            y = event.pageY - yposRect;
            hip = Math.max(width, height);
            hip = Math.sqrt(width**2+height**2) ;
            
        }
        // console.log("start", x, y-yposRect , rect)

        
        setRippleState((old)=>{
            return [ ...old, <Ripple w={hip*2} h={hip*2}  x={x} y={y} key={rippleCounter.current++}></Ripple>]
        })
    });;
    const end = React.useCallback(() => { 

        clearTimeout(startTimer.current)
        // console.log("end")
        setRippleState((old)=>{
            if(old.length>0){
                return old.slice(1)
            }
            return old;
            
        })
      

    },[]);;

    // expone los metodos al paadre, ed , en el button habra 
        // managerref.current.start();
        // managerref.current.end();
    React.useImperativeHandle(ref, () => ({
        start,
        end
    }))

    return <TransitionGroup  component={null}   exit= {true}>{ripplesState ? [...ripplesState] : null }</TransitionGroup>
});
const RippleManager=withStyles2({ styles: styleRippleManager })(RippleManagerBase);
export{
    RippleManager
}