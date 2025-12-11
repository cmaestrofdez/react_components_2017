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
import { EventAwayListener } from './../EventAwayListener';
import setRef from '../setRef';
import useForkRef from '../useForkRef';

import { Transition } from 'react-transition-group';
import useEventCallback from '../useEventCallback';
import { withStyles2 } from './../styles/tinyStylesheetManager'
import clsx from 'clsx';
import { reflow } from '../reflow';
import { transition, easing_enum } from './transitions';
import { transform } from 'lodash';


const TransitionWrapper = React.forwardRef(function Base(props, ref) {
    const {

        inProp, 
        onEnter,
        onEntering,
        onEntered,
        onExit,

        onExiting,
        onExited,
        addEndListener,

        children,
        ...rest
    } = props;
    const nodeRef = useRef(null);
    const attachRef = useCallback((instance) => {
        nodeRef.current = ReactDOM.findDOMNode(instance)
    }, [])
    const mergeRef = useForkRef(children.ref, attachRef);
    const handleRef = useForkRef(mergeRef, ref);

const update = useCallback(()=>{
    const node =  nodeRef.current;
    if(node){
        const rect = node.getBoundingClientRect();
        // console.log(rect)
        node.style.setProperty( "transform", `translate(-108px,0)`);
        node.style.setProperty("transition", transition(["transform"]));
    }
})

    useEffect(() => {
    
        if(!inProp){
            //console.log(" coloca en la posicion inicial al node")
            update()
        }
        
         
    }, [inProp])

    const normalize = (callback) => (appearing) => {
        
        if (nodeRef.current && callback) {
            if (appearing) {
                callback(nodeRef.current, appearing)
            }
            else {
                callback(nodeRef.current)
            }
        }
    }
   
   
    // va desde posicion inicial=(-50, 0), hasta handleEnter=(0,0)
    const handleEnter = normalize((node)=>{

         

        node.style.setProperty(
            "transform",
            `translateX(0px)`
          );
          node.style.setProperty("transition", transition(["transform"]));
          reflow(node)
     
    })
    const handleEntered =normalize((node)=>{})
    const handleEntering =normalize((node)=>{
        // const str  =  transition(['transform']);
        
        // node.style.transition = str;
        // node.style.transform = `translate(0px,0px)`
      //  node.style.setProperty("transform", "translateX(-10px)");
       // node.style.setProperty("transition", transition(["transform"]));
    });
     // const handleEntered = useCallback(normalize(onEntered), [onEntered]);
     //
     const handleExit = normalize((node)=>{
        node.style.setProperty("transition", transition(["transform"]));
         node.style.setProperty("transform", "translate(-108px,0)");
         reflow(node)
     })
     const handleExited = normalize((node)=>{
        // console.log("handleExited totalmente exited", node)
        node.style.setProperty('transition', '');
    })

     
     const handleExiting = useCallback(normalize(onExiting), [onExiting]);
     const handleAddEndListener = useCallback(normalize(addEndListener), [addEndListener]);

    return <Transition
    timeout={500}

            appear={true}
        in={inProp}
         addEndListener={handleAddEndListener}
         onExiting={handleExiting}
         onEnter={handleEnter}  
         onEntered={handleEntered}
         onExit={handleExit}
         onExited={handleExited}
        // onEntering={handleEntering}
        {...rest}  >
        {(state, childProps) => {

            // console.log(state, inProp)

            return React.cloneElement(children, {
                ref: handleRef,
                
                    style:{
                        visibility: state === 'exited' && !inProp ? 'hidden' : undefined,
                    },
                
                ...childProps
            },
            )

        }}
    </Transition>

});



const Zoom = React.forwardRef(function Base(props, ref) {
    const {

        inProp, 
        onEnter,
        onEntering,
        onEntered,
        onExit,

        onExiting,
        onExited,
        addEndListener,
        style, 
        children,
        ...rest
    } = props;
    const nodeRef = useRef(null);
    const attachRef = useCallback((instance) => {
        nodeRef.current = ReactDOM.findDOMNode(instance)
    }, [])
    const mergeRef = useForkRef(children.ref, attachRef);
    const handleRef = useForkRef(mergeRef, ref);



    // posinicial;
const update = useCallback(()=>{
    const node =  nodeRef.current;
    if(node){
    
    
        node.style.setProperty( "transform", `scale(0.8)`);
        node.style.setProperty("transition", transition(["transform"]));
    }
})

    useEffect(() => {
    
        if(!inProp){
            //console.log(" coloca en la posicion inicial al node")
            update()
        }
        
         
    }, [inProp])

    const normalize = (callback) => (appearing) => {
        
        if (nodeRef.current && callback) {
            if (appearing) {
                callback(nodeRef.current, appearing)
            }
            else {
                callback(nodeRef.current)
            }
        }
    }
   
   
    // 
    const handleEnter = normalize((node)=>{
        node.style.setProperty("transform",`scale(1)`);
        node.style.setProperty("transition", transition(["transform"]));
        reflow(node)
        if(onEnter)onEnter(node);
     
    })
    const handleEntered =normalize((node)=>{
        if(onEntered)onEntered(node);
    })
    const handleEntering =normalize((node)=>{
        if(onEntering)onEntering(node);
    });
     
    // pos final
     const handleExit = normalize((node)=>{
        node.style.setProperty("transition", transition(["transform"]));
         node.style.setProperty("transform", "scale(0.8)");
         reflow(node)
     })
     const handleExited = normalize((node)=>{
        node.style.setProperty('transition', '');
    })

     
     const handleExiting = useCallback(normalize(onExiting), [onExiting]);
     const handleAddEndListener = useCallback(normalize(addEndListener), [addEndListener]);

    return <Transition
        timeout={500}

            appear={true}
        in={inProp}
         addEndListener={handleAddEndListener}
         onExiting={handleExiting}
         onEnter={handleEnter}  
         onEntered={handleEntered}
         onExit={handleExit}
         onExited={handleExited}
        // onEntering={handleEntering}
        {...rest}  >
        {(state, childProps) => {
            return React.cloneElement(children, {
                    ref: handleRef,
                
                    style:{
                        visibility: state === 'exited' && !inProp ? 'hidden' : undefined,
                        ...style, 
                        ...children.props.style,
                        
                    },
                
                ...childProps
            },
            )

        }}
    </Transition>

});











const Fade = React.forwardRef(function Base(props, ref) {
    const {

        inProp, 
        onEnter,
        onEntering,
        onEntered,
        onExit,
        timeout=500,
        onExiting,
        onExited,
        addEndListener,
        style, 
        children,
        ...rest
    } = props;
    const nodeRef = useRef(null);
    const attachRef = useCallback((instance) => {
        nodeRef.current = ReactDOM.findDOMNode(instance)
    }, [])
    const mergeRef = useForkRef(children.ref, attachRef);
    const handleRef = useForkRef(mergeRef, ref);



    // posinicial;
const update = useCallback(()=>{
    const node =  nodeRef.current;
    if(node){
    
    
        node.style.setProperty( "opacity", `0`);
        node.style.setProperty("transition", transition(["opacity"]));
    }
})

    useEffect(() => {
    
        if(!inProp){
            //console.log(" coloca en la posicion inicial al node")
            update()
        }
        
         
    }, [inProp])

    const normalize = (callback) => (appearing) => {
        
        if (nodeRef.current && callback) {
            if (appearing) {
                callback(nodeRef.current, appearing)
            }
            else {
                callback(nodeRef.current)
            }
        }
    }
   
   
    // 
    const handleEnter = normalize((node)=>{
        node.style.setProperty( "opacity", `1`);
        node.style.setProperty("transition", transition(["opacity"], {easing:easing_enum.sharp}));
        reflow(node)
        if(onEnter)onEnter(node);
     
    })
    const handleEntered =normalize((node)=>{
        if(onEntered)onEntered(node);
    })
    const handleEntering =normalize((node)=>{
        if(onEntering)onEntering(node);
    });
     
    // pos final
     const handleExit = normalize((node)=>{
        node.style.setProperty("transition", transition(["opacity"],{easing:easing_enum.easeOut}));
         node.style.setProperty("opacity", "0");
         reflow(node)
     })
     const handleExited = normalize((node)=>{
        node.style.setProperty('transition', '');
    })

     
     const handleExiting = useCallback(normalize(onExiting), [onExiting]);
     const handleAddEndListener = useCallback(normalize(addEndListener), [addEndListener]);

    return <Transition
        timeout={timeout}

            appear={true}
        in={inProp}
         addEndListener={handleAddEndListener}
         onExiting={handleExiting}
         onEnter={handleEnter}  
         onEntered={handleEntered}
         onExit={handleExit}
         onExited={handleExited}
        // onEntering={handleEntering}
        {...rest}  >
        {(state, childProps) => {
            return React.cloneElement(children, {
                    ref: handleRef,
                
                    style:{
                        visibility: state === 'exited' && !inProp ? 'hidden' : undefined,
                        ...style, 
                        ...children.props.style,
                        
                    },
                
                ...childProps
            },
            )

        }}
    </Transition>

});






































const Div = React.forwardRef(function Base(props, ref) {
    const { classes  ,...rest} = props;
    return <div ref={ref} className={clsx(classes.div_root)} {...rest}>asddas</div>
});

const TargetElement = withStyles2({
    styles: () => {
        return {
            div_root: {
                background: "green",
                position:'absolute',
                width:'300px',
                border:'3px solid black',

            }
        }
    }
})(Div)


const TransitionWrapper_Test = () => {
    const [show, setShow] = useState(false);
    const [show1, setShow1] = useState(false);
    const [show2, setShow2] = useState(false);
    const ref = useRef();

    return (<>
        <button onClick={() => setShow(!show)}>SHOW_Slide</button>

        <TransitionWrapper inProp={show} >
          <TargetElement/>
        </TransitionWrapper>

        <br></br>
        <br></br>
        <br></br>
        <button onClick={() => setShow1(!show1)}>SHOW_Zoom</button> 
        <Zoom inProp={show1}>
            <TargetElement  style={{background:"yellow"}}/>
        </Zoom> 
        <br></br>
        <br></br>
        <br></br>
        <button onClick={() => setShow2(!show2)}>SHOW_Fade</button> 
        <Fade inProp={show2}>
            <TargetElement  style={{background:"yellow"}}/>
        </Fade> 
    </>)
}
export { TransitionWrapper, TransitionWrapper_Test , Fade };    