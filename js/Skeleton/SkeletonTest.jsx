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
  import {Skeleton} from './Skeleton'
  import useTheme  from './../styles/useTheme';
  import useScrollEvent  from './../useScrollEvent';  

  const SkeletonTest = ()=>{
      const theme = useTheme();
    const stateScrolBar = useScrollEvent()
    console.log(stateScrolBar.state)
    
      
      
      return (
        <>
        <div style={{margin:'0 auto', width:'300px'}} >
            <Skeleton variant={'circle'} animation={{}} color={{}}></Skeleton>
            <Skeleton></Skeleton>
        </div>
        <div style={{height:'1000px'}}>


        </div>
        
        </>
      )
  }

  export {
      SkeletonTest
  }