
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
import { EventAwayListener } from './../EventAwayListener';
import setRef from '../setRef';
import useForkRef from '../useForkRef';
import {Fade} from './../transitions/TransactionWrapper';
import { withStyles2  } from '../styles/tinyStylesheetManager';
import { mergeStyles} from '../styles/mergeStyles';

import clsx from 'clsx';
// import { Fade } from 'react-bootstrap';
const Menu  =React.forwardRef(function Base(props, ref){})
const TestMenu = ()=>{
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
  
    const handleClose = () => {
      setAnchorEl(null);
    };
  return(
    <div>
    <button aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick}>
      Open Menu
    </button>
    </div>

  )
}
export {
    Menu, 
    TestMenu

}