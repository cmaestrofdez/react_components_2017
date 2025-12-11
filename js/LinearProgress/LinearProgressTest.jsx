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
import 'prop-types'

import ReactDOM from 'react-dom';
import useEventCallback from '../useEventCallback';


import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import {LinearProgression} from './LinearProgress'

const LinearProgressionTest = ()=>{
    const  [valueInter, setValueInter] = useState(1);
    const  timerRef = useRef();
    const  linearProgessRef = useRef();
    useEffect(()=>{
          timerRef.current = setInterval(()=>{setValueInter((num)=>num+1);
            },300);
          return ()=>clearInterval(timerRef.current)
    }, [])
    
    

   return (
       <div style={{width:'250px', margin:' 0 auto'}}>
<LinearProgression ref={linearProgessRef} 
    // label={'left'} pone la label a la dcha / izq
    className="otraclase" colorForegound={"blue"} colorBackground={"red"} 
     value={valueInter}
   />
{/* 
<LinearProgression label={'left'}className="otraclase" colorForegound={"blue"} colorBackground={"red"} 
     value={valueInter}
   />
   
<LinearProgression  className="otraclase" colorForegound={"blue"} colorBackground={"red"} 
     value={valueInter}
   /> */}
       </div>
   )
}

export{LinearProgressionTest}