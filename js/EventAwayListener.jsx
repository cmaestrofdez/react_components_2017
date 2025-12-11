import ReactDOM from 'react-dom';
/* eslint-disable */
import React, {
    useLayoutEffect,
    useEffect,
    useRef,
    useState,
    useCallback,
    useReducer,
    useContext,
    forwardRef,}from 'react'; 
import { useMountedRef } from './useMountedRef';
import useForkRef  from './useForkRef';







// const DivNoAchor=React.forwardRef((props, ref)=>{
//     const {onClickHandler} =  props;
//     return <div onClick={()=>{}} style={{
//         color:"white",
        
//       background:"rgba(0,0,0,.8)",
//       width:      '100%',
//       height:     '100%',
//       zIndex:    '10',
//       top:        '0', 
//       left:       0, 
//       position:   'fixed',
//     }}><div ref={ref} >
//         <Grid container>
//             <Grid>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem cum, explicabo at voluptatum omnis laboriosam quasi beatae dicta inventore cupiditate enim ducimus similique nulla eveniet blanditiis quia. Tempore, repudiandae unde.</Grid>
//         </Grid>
//         </div>
//     </div>
// })
//    function PortalTest(){
//       const mref = useRef(null);
//       const [showPortal , setShowPortal]=  useState(true);
//       return (<>
//       <div  id={"portal_container"}ref={mref}></div>
//       {showPortal && <Portal onRender={()=>{}} container={mref}>
      
//         <EventAwayListener eventHandler={"onClick"} eventAway={(e)=>{setShowPortal(false)}}>
//           <DivNoAchor ></DivNoAchor>   
//         </EventAwayListener>
        
//       </Portal>}
//       </>)
//   }













    // file:///C:/Users/cmfdez/Desktop/CODE/reacttypescript1/myapp/src/utils/ClickAwayListener.jsx
   const  EventAwayListener =  React.forwardRef(function Base(props, ref){
        const {children,  eventHandler='onClick', eventAway} = props;
        const noderef =  useRef(null);
        const isMounted =  useMountedRef();
        // este metodo permite clonar la ref y transmitir lo cambios
        //
        const handleImRef =  useForkRef(children.ref ,  handleRef );
        const handleRef = useCallback((instance)=>{
            
             console.log(instance)

             // noderef es inmutable, pero no current que puede cambiar...ouh fuck
            noderef.current=  ReactDOM.findDOMNode(instance);
            },[isMounted]);
        // esto captura los eventos del compenent target.
        // obliga a no hacer nada ...
        const innerCaptureEventsHandlerCallback = useCallback((event)=>{
            
            // la referencia del nodo children nos permitira saber si tenemos que capturar o no el event
            if( !noderef.current.contains( event.target) 
            && document.documentElement 
            && document.documentElement.contains(event.target)){

                eventAway(event)
                
                
                

             }
        })
     
        useEffect(()=>{
            // extraemmos el nombre , lo mettemos en el docuemet cualquier evento pasara por este callback
            const handler = eventHandler.substring(2).toLowerCase();
            document.addEventListener(handler, innerCaptureEventsHandlerCallback);
            return ()=>{
                document.removeEventListener(handler, innerCaptureEventsHandlerCallback);
            }
        }, [eventHandler])

        return (React.cloneElement(children,{ref:handleRef}))
    })
    

    export {EventAwayListener}