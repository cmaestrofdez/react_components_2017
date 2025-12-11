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


import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import {CircularProgression } from './CircularProgression'

const CircularProgressionTest = ()=>{

   return (<CircularProgression label className="otraclase" colorForegound={"blue"} colorBackground={"red"} 
     value={70}
   />)
}

export{CircularProgressionTest}