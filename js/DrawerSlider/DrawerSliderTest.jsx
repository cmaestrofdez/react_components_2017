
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
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import  {withStyles2} from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import DrawerSlider, { DrawerSliderVariant } from './DrawerSlider2';
// import {Modal} from './Modal'
// import { Zoom } from '@material-ui/core';



const Div = (props)=>{
    const {classes , ...rest}=  props;
    
    return (<div className={clsx(classes.root_div)} {...rest}> 
        <ul>
            <li>uno</li>
            <li>dos</li>
            <li>tres</li>
        </ul> 
    
    
        </div>)
}
const DivStyle = (theme)=>{
    return {
        root_div:{
            backgroundColor:'yellow',
            


        }
    }
    
};
const DivWithStyles = withStyles2({styles:DivStyle})(Div);

const DrawerSliderTest =React.forwardRef(function Base(props, ref){
    const [open, setOpen] = useState(false)
    const containerRef = useRef( null)
    return (<>
            <button onClick={()=>{
                setOpen(!open)
            }}  style={{
                background:'yellow',

                position:"absolute",
                left:'400px',
                
                border:'3px solid black'}} >BUTTON</button>
            <div od="anchorref"ref={containerRef}></div>
            <DrawerSlider 
                    variant={DrawerSliderVariant.variant.temporary} 
                    direction = {DrawerSliderVariant.direction.fromLeft}
                    onHide={()=>setOpen(!open)} ref={ref} 
                    open={open}>
            <div style={{width:'250px', fontFamily:"Metropolis Regular"}}>
                                    Lorem ipsum dolor sit amet
                                    
                            </div>
            </DrawerSlider>
        </>);
})


export {
    DrawerSliderTest
}

