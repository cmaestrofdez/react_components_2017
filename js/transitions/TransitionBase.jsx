

import {  Transition } from 'react-transition-group';
import {  transition , duration_enum, easing_enum, reflow } from './transitions';

import useForkRef from './../useForkRef';
import * as ReactDOM from 'react-dom';
import React, {
    useLayoutEffect,
    useEffect,
    useRef,
    useState,
    useCallback,
    useReducer,
    useContext,
    forwardRef,
    Component,
} from 'react';

const styleGrow =  {
    entering:{
        transform:'scale(1.3)',
        opacity : 1
    },
    entered:{
        transform:'scale(1.3)',
        
        opacity : 1,
    },
    exiting :{
        transform:'scale(1)',
        
    },
    exited :{
        transform:'scale(1)'
    }

};


const Grow = React.forwardRef(function Base(props, ref){
    const {children, time=800, inProp} = props;
    const divref = useRef(null);
    const timer = useRef(null);
    const handleRefOwn = useCallback((instance)=>{
        divref.current = ReactDOM.findDOMNode(instance)
   },[])
   const handleRefIntermediary = useForkRef(children.ref, handleRefOwn);
   const handleRef = useForkRef(handleRefIntermediary, ref);
   const handleEnter = (node)=>{
        reflow(node)
   //      console.log("enter")
        node.style.transition=transition(['all'],{duration:duration_enum.duration_200, delay:200, });;
   }
   const handleExit = (node)=>{
       // console.log("exit")
   }
   const addEventListenerEnd = (next)=>{
       
       timer.current = setTimeout(
           ()=>{console.log("")}, 2200);
       // console.log("addEventListenerEnd", next)
   }
   useEffect(()=>{
       return ()=>clearTimeout(timer.current);
   },[])
   
    return(<Transition
        addEndListener={addEventListenerEnd}
        onEnter={()=>{ handleEnter(divref.current)}}
        onExit={()=>{handleExit(divref.current)}}
        in={inProp}
        timeout={time}                                                                                         
        >{(state, childProps)=>{
            console.log(state)
        return React.cloneElement(children, {
            ref:handleRef,
            style:{
                opacity : 0, 
                
                overflow:false,
                ...styleGrow[state],
                ...children.props.style
            },
            ...childProps
        })
    }}</Transition>)

})
export{
    Grow
}

// uso!:
// const stylediv = {padding: "0px",
// backgroundColor: 'green',

// width: '50px',
// height: '50px',
// margin: '0 auto',}
// const TransitionTest = ()=>{
//     const [inTx , setInTx] = useState(false);
//     // console.log(transition.transition('margin'))
//     // console.log(transition(['padding','all'],{duration:duration_enum.duration_200}))
//     // console.log(transition(['padding','all', 'transtionX'],{duration:duration_enum.duration_200, delay:200, }))
    
//     return (<>
    
//         {/* <TransitionBase  inProp={inTx}><div><GridT/></div></TransitionBase> */}
//         <Grow inProp={inTx}>
//                 <div style={{...stylediv}}>
//                     <span>esto es un span</span>
//                     </div>
//                     </Grow>
        
//         <button onMouseLeave={()=>{setInTx(!inTx)}} onMouseOver={()=>{setInTx(!inTx)}} type="input" style={{border:'1px solid black'}}   onClick={()=>{setInTx(!inTx)}}>esto es la leche</button>

//     </>
        
//     )
// }



