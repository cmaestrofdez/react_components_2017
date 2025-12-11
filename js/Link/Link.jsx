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
import { Grow } from './../transitions/TransitionBase'
import useEventCallback from '../useEventCallback';


import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import  {Typos} from './../typos'
import {SvgIcon} from './../SvgIcon/SvgIcon'

/*
https://github.com/WICG/focus-visible/blob/v4.1.5/explainer.md
The status quo, :focus, is quite problematic:

    Many developers disable the default focus ring in their CSS styles, others attempt to style it in concert with their design. The former often seems to be a result of finding the default focus ring both aesthetically unpleasant and confusing to users when applied after a mouse or touch event and introduces accessibility problems. The latter inevitably creates considerably more of the kind of problem that the former was trying to solve.
    Some native elements in some browsers, notably <button> in Chrome, have a "magic" focus style which does not apply unless focus was received via a keyboard interaction.

To deal with this:

    It seems evident that a visual indication of what has focus is only interesting to a user who is using the keyboard to interact with the page. A user using any kind of pointing device would only be interested in what is in focus if they were just about to use the keyboard - otherwise, it is irrelevant and potentially confusing.
    Thus, if we only show the focus ring when relevant, we can avoid user confusion and avoid creating incentives for developers to disable it.
    A mechanism for exposing focus ring styles only when the keyboard is the user's current input modality gives us this opportunity.

*/

function handleVisibilityChange(){
    //  windows. carga a visibilityState con visible, hidden prerender
    // este flag
    if(document.visibilityState){
        console.log("handleVisibilityChange", document.visibilityState)
        if(true){
            isKeyEvent = true;
        }
    }

}

function init(ownerDoc){
    ownerDoc.addEventListener('keydown', handleKey, true);
    ownerDoc.addEventListener('mousedown', handlerPointerDown, true);
    ownerDoc.addEventListener('pointerdown', handlerPointerDown, true);
    ownerDoc.addEventListener('touchstart', handlerPointerDown, true);
    ownerDoc.addEventListener('visibilitychange', handleVisibilityChange, true);

}
let isKeyEvent = false;

//todos los eventos key cambian el estado de isKeyEvent=true , menos meta blla
function handleKey(event){
    if (event.metaKey || event.altKey || event.ctrlKey) {
        return;
      }
      isKeyEvent = true;

}
// marca el  flaf isKeyEvent como false, el user ha dejado de dar a la tecla
function handlerPointerDown(){
    isKeyEvent = false;
}


let  windowTimer = null;
let  isWindowTimer = false;
function handleBlurVisible(){
    isWindowTimer = false;
    clearTimeout(windowTimer);
    setTimeout(()=>{
        isWindowTimer =true;
    }, 100);
}
function isFocusVisible(event) {
    const {target} = event;
    try{
        return target.matches(':focus-visible');
    }catch(error){

    }
    return isKeyEvent;
}

// https://github.com/mui-org/material-ui/blob/62e4d486e480019912f99da0121262fa068f2ca1/packages/material-ui/src/utils/useIsFocusVisible.js#L134


// https://github.com/WICG/focus-visible/blob/v4.1.5/src/focus-visible.js
 // https://wicg.github.io/focus-visible/demo/
function useFocusVisible(){
     const cbref = React.useCallback((instance)=>{
         const node = ReactDOM.findDOMNode(instance);

         if(node!=='undefined'){
            init(node.ownerDocument);
             if(typeof document!== 'undefined'){
                    //document.addEventListener('DOMContentLoaded',loadDom, false)
                    //window.addEventListener('DOMContentLoaded',load, false)


             }
         }
     },[])
     return {cbref, onVisibleChanged:handleBlurVisible,isFocusVisible}
}
const styleLink = ({typography, ...theme})=>{
    return{
        link_root_underline_hover :{
           
            '&:link':{
                
                textDecoration:'none',
              
            },
            '&:hover':{
                
                textDecoration:'underline',
              
            },
            '&:active':{
                
                
              
            },
        },
        link_root_underline_always :{
           
            '&:link':{
                textDecoration:'underline',
            },
            '&:hover':{
                textDecoration:'underline',
            },
            '&:active':{},
        },
        link_root_underline_none :{
            '&:link':{
                textDecoration:'none',
            },
            '&:hover':{
                textDecoration:'none',
            },
            '&:active':{},
        },
        link_rook_icon:{ // 
            verticalAlign:'middle',
            paddingRight:8,
            display:'inline-block',
            padding:'6px 16px 6px 2px', //intenta equilibrar el anchor cuando el tamaño del icon el Medium
        },
        link_rook_icon_sm:{ 
            padding:'6px 8px 6px 2px',
            lineHeight:'100%', // afina mejor la altura del texto respecto al icono...
        } ,
        link_rook_icon_md:{
            padding:'6px 16px 6px 2px', 
            lineHeight:1.33, // afina mejor la altura del texto respecto al icono...
    } ,
        
        link_rook_icon_lg:{ 
            padding:'6px 16px 6px 2px',
            lineHeight:1.83, // afina mejor la altura del texto respecto al icono...
            
        } ,
        link_root_noicon_spacing:{
            padding:'6px 12px 6px 12px',
        },
       link_root :{ // para todos los casos con o sin icon
        
        color:'black',
         display:'inline-flex',
        cursor:'pointer',        
        [`${theme.breakpoints.up("sm")}`]:{
            // backgroundColor:"red",
        },
        [`${theme.breakpoints.up("md")}`]:{
            backgroundColor:"green",
            // padding:'1px 3px 1px 3px',
        },

//         '&:hover':{
           
           
//         },
//          '&:active':{
//            //  backgroundColor:'orange',
//         },
//          '&:link': {
            
//    //          backgroundColor:"green",
//           },
//           /* Visited links */
//           '&:visited' :{
//       //       color: 'purple',
//           },
          
          
//           /* Focused state */
//           '&:focus' :{
//             // color: 'orange',
//           },
//           /* Activated state */
//           '&:active' :{
//             // color: 'green',
//           },
       },
    }
};

const LinkBase = React.forwardRef(function LinkBase(props, ref) {
    const {
        href="#",
        iconSize = 'md', // {sm , md, lg}
        icon:iconLink=undefined, // el tamaño del icon es el tamño de fontSize...el line heigt :100% siempre encajara dentro...si el tamaño del texto no  conindicide con el fontSize entonces hy que ajustar el line height
        underline='none',
        children,
        classes,
        as : Component='a' ,
        ...rest
    } =props;
    const {cbref,onVisibleChanged, isFocusVisible}=  useFocusVisible();
    const [isInFocusState,setIsInFocusState ] = useState(false)

    const handleBlur = useEventCallback((event)=>{
        if(isInFocusState){
            onVisibleChanged();
            setIsInFocusState(false)
        }

        console.log("handleBlur", isFocusVisible(event))
    },[])
    const handleFocus = useEventCallback(event=>{
        console.log("handleFocus", isFocusVisible(event))
        if( isFocusVisible(event)){
            setIsInFocusState(true)
        }

    })
    
    const c = {
        [classes[`link_root_underline_${underline}`]]: underline,
        // [classes.link_root_icon]: iconLink!==undefined,    
        [classes[`link_rook_icon_${iconSize}`]]:  iconLink!==undefined,
        
    }
    
    return    (
        <Component
        href={href}
        className={clsx( classes.link_root, c)}
        ref={cbref} 
        onFocus={handleFocus} 
        onBlur={handleBlur} {...rest}  >
            
            {iconLink}
            
            
            
            {children}
            
            
        </Component>
    )





});

const  Link = withStyles2({ styles:styleLink  })( LinkBase);
export{
    Link
}


