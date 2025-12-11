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
import {BackdropBase} from './Backdrop'

const BackdropTest = ()=>{
    const [open, setOpen] = React.useState(false);
    const handleClose = () => {
      setOpen(false);
    };
    const handleToggle = () => {
      setOpen(!open);
    };
  
    return (<>
    <button onClick={()=>handleToggle()}>button</button>
    <BackdropBase.Backdrop open={open}><div style={{position:"absolute", 
        background:'white', 
        top:'50%',
        left:'50%',
        
        padding:'200px',
        transform:'translate(-50%, -50%)'}} onClick={()=>handleClose()}>dasasddsa</div></BackdropBase.Backdrop>

    </>);
}
export{
    BackdropTest
}