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
import { EventAwayListener } from './../../EventAwayListener';

import useForkRef from '../../useForkRef';

import { Transition } from 'react-transition-group';
import useEventCallback from '../../useEventCallback';
import { withStyles2 } from './../../styles/tinyStylesheetManager'
import clsx from 'clsx';
import { reflow } from '../../reflow';
import { transition, easing_enum } from '../transitions';

import { Grid} from '../../gridflex';
import {Typos} from '../../typos'
const stylesTransitions = {
    entered :{
//         height:'auto',
// height: 'auto', // edo final , entonces el sera  visible
overflow: 'visible', 

      
    },
    entering :{
        overflow: 'hidden',  // el proceso en entrar el nodo quitara parte de los hijos wrapper, y wrapperinner
  //      height:'54px', // este el el tamaño del wrapper, y wrapperinner ,esto tendra que se calculado en el callback
    },


    
    exiting:{ //desde done...
        overflow:'hidden',
        // height:'54px', 
        minHeight:0,
        
    },
    exited:{
         height:'0px',  // altura de incio y altura final siempre comienza colapsado
        overflow:'hidden' // posicion de incio, y posicion final
     
    }
}
/*
aqui el juego esta entre el overflow:hidden 
*/

const Collapsible = React.forwardRef(function  Base(props, ref){
    const {children , 
        component:Component='div',
        addEventListener,
        onExit, 
        timeout=200, // ms
        inProp} = props;
    const nodeRef = React.useRef(null);
    const wrapperRef = React.useRef(null);
    const [clientHeight, setClientHeight] = React.useState(0)
    const handleRef = useForkRef(ref,  nodeRef );
    // tengo que usar el contructor para tener la altura, del nodo que quiero cubrir.
    // si o pongo en el metodo de normaliztionCall no me funciona,,, creo que es la magia de reflow...pero asi funciona.,
    useEffect(()=>{
        const wrapperHeight = wrapperRef.current ? wrapperRef.current.clientHeight : 0;
        // console.log(wrapperHeight)
        setClientHeight(wrapperHeight)
    },[])
    const normalizeCallback =(cb)=>(node, isAppearing)=>{
        // console.log(nodeRef.current)
        if(cb){
            if(isAppearing===undefined){
                cb(nodeRef.current)
            }else{
                cb(nodeRef.current, isAppearing)
            }
        }
    }
    const handleEnter= normalizeCallback((node, isAppearing)=>{
        // console.log("wrapperRef.current.height",wrapperRef.current.style)
        // edo final , entonces el sera  visible
        // es mejor setProperty que una asignacion. No se porque pero funciona 
        node.style.setProperty('height', 'auto');
        
    });
    const handleEntering = normalizeCallback((node,isAppearing)=>{
        // console.log(clientHeight)
        // console.log("handleEntering")
        node.style.setProperty('height',`${clientHeight}px`)
        }
    );
    const handleExiting = normalizeCallback((node,isAppearing)=>{ 
        node.style.setProperty('height',`${clientHeight}px`)
        }
    );
    const addEventListenerHandler = (node, done)=>{
        if(addEventListener){
            addEventListener(node, done)
        }
    }
  
    // toca meterlo en la lista a ver si funciona...
    return (
        <Transition 
        onEnter={handleEnter}
        onEntering={handleEntering}
        onExit={normalizeCallback((node, isAppearing)=>{onExit ? onExit(node): null})}
        onExiting={handleExiting}
        // onExited={}
        timeout={timeout} 
        addEndListener={addEventListener}
        in={inProp} 
         
        >
        {
            (state, childProps)=>{
                
                let  stylef ;
                const transtionsParam = {transition:`height  ${timeout}ms ease`}
                if(state=='entered'){
                    stylef = {...stylesTransitions[state]};
                }else if(state=='entering' && inProp){
                    stylef = {...stylesTransitions[state]};

                }
                else if(state=='exiting' ){
                    stylef = {...stylesTransitions[state]};
                }

                else if(state=='exited' ){
                    stylef = {...stylesTransitions[state]};
                }

                // console.log(state, stylef)
                return(
                <Component id={"container"} 
                
                style={{
                    // background:"#ff44ff",
                    ...transtionsParam,
                    ...stylef,
                    
                    }}
                    ref={handleRef}
                    // {...childProps}
                    >
                        {/* esto nunca se toca, todo el trabajo esta metido en div container. lo unico que tenemos que 
                        hacer es guardar una referencia para calcular el su altura de modo que podemos meterselo 
                        a el container */}
                    <div id={"wrap"} style={{display:"flex"}} ref={wrapperRef}>
                         <div id="wrapinner" style={{width: '100%',}}> 
                                {children}
                         </div> 
                    </div>
                </Component>)
            }

        }
    
         </Transition>
         );
})







const CollapsibleWrapper_Test = () => {
    const [show, setShow] = useState(false);
    
    const ref = useRef();
    const stylesIn= {display:'block', maxHeight:'100px'  , background:"#f1f1f1"};
    const stylesOut= {display:'block', maxHeight:'00px'};
    const styles = show ? stylesIn : stylesOut;

    return (<>
        <button onClick={() => setShow(!show)}>SHOW_Slide</button>
        <Collapsible inProp={show}>
              <Grid container  style={{}}>
                <Grid xs={12} md={12}   >
                <Typos  typeVariant={"body2"}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, harum impedit iure ea aliquam pariatur consequuntur deserunt necessitatibus illo nam esse ex voluptatem distinctio incidunt, quibusdam aut odit placeat nesciunt?</Typos>
                    
                    
                </Grid>
            </Grid>
             
        </Collapsible>
    
    </>)
}
export {
    Collapsible,
    CollapsibleWrapper_Test};
