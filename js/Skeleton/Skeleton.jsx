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


import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { useImperativeHandle } from 'react';

    // TODO:
    //  Skeleton
    //  no me decido como hacerlo... rectangle circle...si pero no se muy bbien como colocarlos...
    //  aqui hay un tutorial  guay para hacer.
    //  el efecto de wave requiere usar un pshedo elemento after para que ademas del pulse se mueva un 
    //  https://github.com/mui-org/material-ui/blob/512896973499adbbda057e7f3685d1b23cc02de9/packages/mui-material/src/Skeleton/Skeleton.js
    //  usa un span con block., pero akl final he tenido que poner un div
    //  por cierto he visto esto para buscar el color dominante https://manu.ninja/dominant-colors-for-lazy-loading-images/
    // 
    const styleSkeletonBase=()=>{
        return{

        }
    }
    const SkeletonBase = React.forwardRef(function SkeletonBase(props, ref) {
        const skeleton =(w, h)=>(<div id="circle_skeleton" style={{
            display:'flex',
            
            animation:' pulseKeyframe_skeleton_styleSheet_Static_css 1.5s ease-in-out 0.5s infinite',
            backgroundColor:'rgba(0,0,0,.11)', display:"block", width:w, height:h, borderRadius:'50%', }}></div>);
    
        const skeletonLine =(w, h)=>(<div id="text_skeleton" 
        id="line"
        style={{
            flexGrow:1,
            marginTop:'4px',

                animation:' pulseKeyframe_skeleton_styleSheet_Static_css 1.5s ease-in-out 0.5s infinite',
                backgroundColor:'rgba(0,0,0,.11)', 
                display:"block",
                // maxWidth:'fit-content',  esta prop parece que desplaza para poder usar el &:after{pos:rel,  }
                height:'2em', 
                borderRadius:'3px', }}></div>);
        const skeletonRectangle =(w, h)=>(<div id="text_skeleton" style={{
                    marginTop:'4px',
                        animation:' pulseKeyframe_skeleton_styleSheet_Static_css 1.5s ease-in-out 0.5s infinite',
                        backgroundColor:'rgba(0,0,0,.11)', display:"block", 
                        
                        // maxWidth:'fit-content',  esta prop parece que desplaza para poder usar el &:after{pos:rel,  }
                        height:h, borderRadius:'3px', }}></div>);
        return (<>
            {/* {skeleton(50,50)} */}
            {skeletonLine(0, 32)}
            
            <div  style={{display:'flex', justifyContent:'flex-start'}}>
            <div id="cicle"style={{
                animation:' pulseKeyframe_skeleton_styleSheet_Static_css 1.5s ease-in-out 0.5s infinite',
                borderRadius:'50%', 
                height:'42px', 
                width:'42px', 
                borderRadius:'50%', 
                alignSelf:'center',
                backgroundColor:'rgba(0,255,0,.11)',
                
                }}>1</div>
            <div style={{flexGrow:'1', flexDirection:'column'}}>
                <div  style={{
                    animation:' pulseKeyframe_skeleton_styleSheet_Static_css 1.5s ease-in-out 0.5s infinite',
                    backgroundColor:'rgba(0,255,0,.11)',
                    margin:'6px 0 6px 6px',

                }}>1</div>
                <div  style={{
                    animation:' pulseKeyframe_skeleton_styleSheet_Static_css 1.5s ease-in-out 0.5s infinite',
                    margin:'6px 0 6px 6px',
                    backgroundColor:'rgba(0,0,0,.11)'
                }}>1</div>
            </div>
            
            </div>
            {skeletonRectangle(0, 65)}
            
            
        </>)

    })
    const Skeleton = withStyles2({ styles: ()=>{} })(SkeletonBase);
    
    
    export {
        Skeleton
    }
