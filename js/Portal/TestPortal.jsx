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

import {Portal} from './Portal'
import {EventAwayListener} from './../EventAwayListener'
import { withStyles2 } from '../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { Transition } from 'react-transition-group';

const DivStyle = (props)=>{
    const {classes, ...other} = props;
    
    return <div className={clsx(classes.root_div)} {...other}>adsdss</div>
}
const divStyle = (theme)=>{
    return {
        root_div:{
            backgroundColor:"blue",
            color:'white',
        }
    }
}
const styleFade = {
    exited : {
        opacity:0,

    }
}


const defaultStyle = {
    transition: `opacity ${800}ms ease-in-out`,
    opacity: 0,
  }
  const transitionStyles = {
    entering: { opacity: 1 },
    entered:  { opacity: 0 },
    exiting:  { opacity: 1 },
    exited:  { opacity: 1 },
  };  





const PortalDiv =  withStyles2({styles:divStyle})(DivStyle)
function PortalTest() {
    
    const mref = useRef(null);
    const [showPortal, setShowPortal] = useState(true);
    return (<>
        <button onClick={()=>{ setShowPortal(!showPortal)}}>asdds</button>
        <div ref={mref} id={"portal_container"} ></div>
        {/* <Portal    onRender={() => {}}  ><PortalDiv style={{}}/>  </Portal> */}
        <Transition  unmountOnExit={false} in={showPortal}  timeout={800}>
                {(state, childProps)=>{
                    console.log(state)

                    return (
                        // <PortalDiv style={{...defaultStyle,...transitionStyles[state],  backgroundColor:"green"}} />
                        <Portal     onRender={() => {}}  >
                            <PortalDiv style={{...defaultStyle,...transitionStyles[state],  backgroundColor:"green"}} />
                              </Portal>
                        
                    )
                    
                }}
            </Transition>
        
    </>)
}
function  TestPortal(){
    return <PortalTest/>

}

export {
    TestPortal
}

