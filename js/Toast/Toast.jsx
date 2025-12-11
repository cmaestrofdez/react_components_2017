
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
const ToastBase  =React.forwardRef(function Base(props, ref){
    const {open, onClose,  position='top_left',  children , classes,  hide, Component = 'div',...rest} = props;

    const timerRef = useRef();
    useEffect(()=>{
        if(open && hide){
            timerRef.current = setTimeout(()=>{
                handleClickClose()
                console.log("timer out")
            }, hide)
        }
    },[open])

    const pauseTimerHandler = ()=>{
        console.log(timerRef.current)
        clearTimeout(timerRef.current)
    }
    
    const  handleResumeTime = useCallback(()=>{
        if(open && hide){
            timerRef.current = setTimeout(()=>{
                handleClickClose()
                console.log("timer out")
            }, hide)
        }
        
    })
    const handlerMouseEnter = useCallback((event)=>{
        pauseTimerHandler(event);
    })
    const handlerMouseExit = useCallback((event)=>{
        handleResumeTime(event);
    })

    const  nodeRef = useRef(null);
    const handleImRef = useForkRef(children.ref, handleRef);
    const handleRef = useCallback((instance)=>{
        nodeRef.current = ReactDOM.findDOMNode(instance);
    })

    const [exit, setExit] =useState(false);
    const handleExited = ()=>{
      //  console.log("EXITED!HOLA!")
        setExit(true)
    }

    const clickAwayListener = ()=>{}
    
    const handleEnter = ()=>{
    //    console.log("ENTER!HOLA!")
        setExit(false)
    }
    const handleClickClose = useCallback((event)=>{
        // console.log("handleClose", event.target== event.currentTarget)
        // console.log("containes?",!nodeRef.current.contains( event.target) );
        if(onClose)onClose(event?event:null)
    })
    const handleWindowBlur = useEffect(()=>{
        if(open){
            window.addEventListener('focus', ()=>{console.log("focus")})
            window.addEventListener('blur', ()=>{console.log("unblur")})
            return ()=>{
                window.removeEventListener('focus', ()=>{console.log("unfocus")});
                window.removeEventListener('blur', ()=>{console.log("unblur")});
            }
        }
        
    },[open])
    console.log(open && exit)
    if(!open && exit){
        return null;
    }

    
    

    const c = {
         [classes[`position_${position}`]]:true,
         [classes['paper']]:true,
    
    }

    return  (<Fade in={open}   
                      
                    onEnter={handleEnter}   
                    onExited={handleExited}>
                        <Component
                        onMouseOut={handlerMouseExit}
                        onMouseEnter={handlerMouseEnter}
                          onClick={handleClickClose} className={clsx(c, classes.root_toast)} style={{}} ref={handleRef} {...rest}>
                            {children}
                        </Component>
            </Fade>)
});

const styleToast = (theme)=>{
    return {
            
            root_toast : mergeStyles({
                display:"flex", 
                position:"fixed", 
                background:"red",
                
            },{
                [`${theme.breakpoints.up("sm")}`]:{
                    background:"blue", 
                }, 
                [`${theme.breakpoints.up("md")}`]:{
                    background:"yellow"
                }


            }),
            paper :{
                 boxShadow : theme.shadows(5),
                 borderRadius: '3px'
            },
            
            position_top_left : {
                justifyContent:'flex-start',
                top: 8,
                right: 'auto',
                left:18,
            },
            position_top_right : {
                justifyContent:'flex-end',
                top: 8,
                right: 18,
                left:'auto',
            }, 
            position_bottom_right : {
                justifyContent:'flex-start',
        
                left: 'auto',
                right:8,
                backgroundColor:"red",
                bottom:18,
            },
            position_bottom_left : {
                justifyContent:'flex-start',

                left: 8,
                right:'auto',
                backgroundColor:"red",
                bottom:18,
                
            },
            position_bottom_center : {
                bottom:18,
                left: '50%',
                right: 'auto',
                transform: 'translateX(-50%)',
                
            },
            position_top_center : {
                top:8,
                left: '50%',
                right: 'auto',
                transform: 'translateX(-50%)',
                
            }

            

    }
}

// /esta guay el tema del Fade con eso vale. pero mejor el slider a ver que tal
// tengo que hacer tb que funcione los breakpoints en el style que no funcionan y no se si lo estoy haciendo bien
// anotar el tema

const Toast =  withStyles2({styles:styleToast})(ToastBase);
const ToastPosition = {
    topLeft : 'top_left',
    topRight : 'top_right',
    bottomLeft  : 'bottom_left',
    bottomRight  : 'bottom_right',
    bottomCenter  : 'bottom_center',
    topCenter  : 'top_center',
}
const TestToast = ()=>{
    const [open, setOpen] = useState(false)
    
    return (<>
    
            <button onClick={()=>{
                setOpen(!open)
            }}  style={{border:'1px solid black'}} >BUTTON</button>           
            <Toast 
                // hide={1600} 
                position={ToastPosition.topCenter} onClose={()=>{setOpen(false)}} open={open} ><div style={{margin:'6px'}}>esrserse HOLA!</div></Toast>
        </>);
    
}
export {
    Toast,
    TestToast
}