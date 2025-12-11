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
import {Grow} from './../transitions/TransitionBase'
import useEventCallback from '../useEventCallback';
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { TransitionGroup } from 'react-transition-group';
function computeXY(x ,y, w, h){
    return {xpos : x - w / 2, ypos:y - h / 2}
}
const duration=1000;
const Ripple =(props)=>{
    const {x, y, w, h, className, onExit, timeout=duration, inProp, id}= props;
     // console.log(className)
    const  {xpos, ypos} = computeXY(x,y,w, h);
    const [clses,setClses]=useState(className);
    // console.log(x, xpos, y, ypos);
    useEffect(()=>{
        if(onExit && timeout){
            setTimeout(()=>{
                    console.log("TIME!")
          //           onExit();
                    // setClses("rippleInVisible-0-2-2")
            }, timeout)
        }
    },[onExit, timeout, inProp])
    return(
        
    <span  className={clses} style={{
        
        borderRadius:'50%',
        top:`${ypos}px`,  
        left:`${xpos}px`,
        position:'absolute',
        background:'rgba(255, 0,0,1)', 
        width:`${w}px`, 
        height:`${h}px`}}></span>
        
        )
}
const styleButtonRx=(theme)=>{
    return{
        rippleVisible: {
            // opacity: 0.3,
           //  transform: 'scale(1)',
            animation: `keyframes-mui-ripple-enter-0-2-3 ${duration}ms ease`,
          //   transition:'transform 600ms ease 0'
        },
    
        rippleInVisible: {
            opacity: 0.7,
            transform: 'scale(0)',
            animation: `keyframes-mui-ripple-exit-0-2-4  ${duration}ms ease `,
        },
        '@keyframes mui-ripple-enter': {
            '0%': {
                transform: 'scale(0)',
                opacity: 0.31,
            },
            '100%': {
                transform: 'scale(1)',
                opacity: 0.63,
            },
        },
        '@keyframes mui-ripple-exit': {
            '0%': {
                transform: 'scale(1)',
                opacity: 0.1,
            },
            '100%': {
                transform: 'scale(0)',
                opacity: 0.3,
            },
        },
        
    
    }
}
// file:///C:/Users/cmfdez/Desktop/CODE/reacttypescript1/myapp/src/compontent/Button.jsx
const ButtonRx = React.forwardRef(function Base(props, ref){
    const {classes, rest}=props;
    // console.log(classes)
    const buttonRef = useRef();
    const [ripplesState, setRippleState] = useState([]);
    const rippleCounter = useRef(0);
    const handleRef = useCallback((instance)=>{
        buttonRef.current = instance;
        
    },[]);
    useEffect(()=>{
        console.log(rippleCounter.current )
    }, [  rippleCounter]);
    const handleMouseUp = useCallback((event)=>{

        
        // TTODO : si le doy lo hace bien.
        // el problema es cuando suelto el mouse:
        //     el span desaparece inmediatamente.
        //     el reto hace hacer que cuando se de al handlMouseup el span tarde un no desaparezca inmediatamnte si no que espere a termine 
        //     la aimacion de desparecer, se me ocurre usar o bien un timer... o bien usar un Transition ...o no se
        // setTimeout(()=>{
        //     console.log("timeout")
        // },500)
        
        //  setRippleState((oldState)=>{
        //      const newState =  oldState.slice(1);
        //      console.log(newState)
        //     return [...newState]
        //  })
        //console.log(ripplesState)
       //  console.log("endCommit:up", event.pageX, event.pageY)

            
    })
    const handleMouseDown = useCallback((event)=>{
        event.preventDefault();

         // setRippleState([...ripplesState,{id:rippleCounter.current, x:event.pageX,y: event.pageY}])
        setRippleState([...ripplesState, {id:rippleCounter.current, x:event.pageX,y: event.pageY}])
        // console.log(ripplesState)
       rippleCounter.current+=1; 
     //   console.log("startCommit:down", event.pageX, event.pageY)
    })
    
    React.useImperativeHandle(
        ref,
        () => ({
            // pulsate,
            // start,
            // stop
        }),
        [],
    );
    return (<button 
        // onTouchEnd={handleTouchEnd}
        // onTouchMove={handleTouchMove}
        // onTouchStart={handleTouchStart}
        onMouseUp={handleMouseUp}
        onMouseDown={handleMouseDown}
        style={{
            display:'block',
            overflow:'hidden',
            background:'white',
             position:'absolute',
        height:'256px',
        width:'256px',
         border:'1px solid black', 
         top:0, 
         left:0,
         padding:'6px', 
         // pointerEvents: 'none',
       
    }} ref={handleRef} label="">
        <TransitionGroup component={null}>
        {
            ripplesState.map((coord,index)=>{
                const {x, y} = coord;
                return <Ripple onExit={undefined} id={index} className={clsx(classes.rippleVisible)} key={index}x={x} y={y} w={256*1} h={256*1} />
            })
              

        }
        </TransitionGroup>
        <span style={{
  background:'transparent',
                position:'absolute',
                transform:'translate(-50%, -50%)',
                top:'50%', 
                left:'50%', 
                
            }}
        >
        este es el btuuon {rippleCounter.current}
        </span>

    </button>)

})
const ButtonRxImpl= withStyles2({styles:styleButtonRx})(ButtonRx);
const ButtonTestFCK = React.forwardRef(function Base(props, ref){
    return (<ButtonRxImpl/>)
});

export  { ButtonTestFCK }






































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
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { TransitionGroup } from 'react-transition-group';
function computeXY(x ,y, w, h){
    return {xpos : x - w / 2, ypos:y - h / 2}
}
const duration=1000;
const styleRipple = () => { }
const Ripple = withStyles2({ styles: styleRipple })(React.forwardRef(function Base(props, ref) {
    const {onExited, x, y, w, h, className, onExit, timeout=duration, inProp, id}= props;
    console.log(x, y, w, h)
     // console.log(className)
    const  {xpos, ypos} = computeXY(x,y,w, h);
    useEffect(()=>{
        // aqui la clave es llamar a onExited depues de montar el component,
        // de lo contrario el componente seguira montado.
        // si se usa TransitionGroup y se llama onExited el component automaticamente se
        // quitara del state del ripplemanager dado que se desmontara.
        if(onExited && timeout){
            const timerid =   setTimeout( onExited, timeout)
            return ()=>{clearTimeout(timerid)}
        }
      },[onExited, timeout])
      return(
        
        <span  className={ {}} style={{
            
            borderRadius:'50%',
            top:`${ypos}px`,  
            left:`${xpos}px`,
            position:'absolute',
            background:'rgba(255, 0,0,1)', 
            width:`${w}px`, 
            height:`${h}px`}}></span>
            
            )
}));

const styleRippleManager = () => { }
const RippleManager = withStyles2({ styles: styleRippleManager })(React.forwardRef(function Base(props, ref) {
    const [ripplesState, setRippleState] = useState([]);
    const rippleCounter = useRef(0);
    const startTimer = useRef(null);
    
    const start = React.useCallback((event, rect) => { 
        console.log("start", rect)
        const { width , height } = rect;
        setRippleState((old)=>{
            return [ ...old, <Ripple w={width} h={height}  x={event.pageX} y={ event.pageY} key={rippleCounter.current++}></Ripple>]
        })
        



            // +como hago para quietar un eelemto de el state esperando a que termine la animacion 
            // lo idea que he tenido el bloquear el end
            //     +otra posibilidad es usar  en el span pero nose
                
                  


    });;
    const end = React.useCallback(() => { 

        clearTimeout(startTimer.current)
        console.log("end")
        setRippleState((old)=>{
            if(old.length>0){
                return old.slice(1)
            }
            return old;
            
        })
      

    },[]);;

    React.useImperativeHandle(ref, () => ({
        start,
        end
    }))

    return <TransitionGroup  component={null}  exit= {true}>{ripplesState ? [...ripplesState] : null }</TransitionGroup>
}));





const Button = withStyles2({ styles: () => { } })(React.forwardRef(function Base(props, ref) {
    const rippleManagerRef = useRef();
    
    
    const buttonRef = React.useRef(null);
    const [focusVisibleState, setFocusVisibleState] = React.useState(false);
    const handleClick = useCallback((event)=>{
        
        rippleManagerRef.current.end();
    })
    const handleMouseDown = useCallback((event)=>{
        const rectContainer = buttonRef.current.getBoundingClientRect();
        rippleManagerRef.current.start(event, rectContainer);
        
          
    })
 // activa y descativa el state focus, añade la referencia del boton
    // peimero tiene que saltar este evento para despues que salte el  handleMouseDown
    const handleFocus = React.useCallback((event) => {
        if (!buttonRef.current) {
            buttonRef.current = event.currentTarget;

        }
        setFocusVisibleState(true)
        // console.log('focus',event, buttonRef.current)
        // if (onFocus) {
        //     onFocus(event)
        // }
    })
    return (<button
        // onClick={handleClick}
        onFocus={handleFocus}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        style={{
            display: 'block',
            overflow: 'hidden',
            background: 'white',
            position: 'absolute',
            height: '256px',
            width: '256px',
            border: '1px solid black',
            top: 0,
            left: 0,
            padding: '6px'
        }} 
        ref={buttonRef}
        >

        <RippleManager ref={rippleManagerRef}></RippleManager>
        <span style={{
            background: 'transparent',
            position: 'absolute',
            transform: 'translate(-50%, -50%)',
            top: '50%',
            left: '50%',

        }}
        >
            este es el btuuon 
        </span>
    </button>)
}));

const ButtonTest = React.forwardRef(function Base(props, ref) {
    return (<Button />)
});

export { ButtonTest }
