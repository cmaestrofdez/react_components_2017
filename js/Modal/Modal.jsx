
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
  import  ReactDOM from 'react-dom';
import { EventAwayListener } from './../EventAwayListener';
import setRef from '../setRef';
import useForkRef from '../useForkRef';
import {BackdropModal} from './BackdropModal';
import { Transition } from 'react-transition-group';
import useEventCallback from '../useEventCallback';
import  {withStyles2} from './../styles/tinyStylesheetManager';
import clsx from 'clsx';






const duration = 400;

const defaultStyle = {
  transition: `opacity ${duration}ms ease-in-out`,
  opacity: 0,
}

const transitionStyles = {
  entering: { opacity: 1 },
  entered:  { opacity: 1 },
  exiting:  { opacity:1 },
  exited:  { opacity: 0 },
};



/**
 * 
 * NOTA: 
 *      cuando sale el modal se debe meter en el body del doc una cosa como overflow :hidden
 *      se debe manejar los events como resize, 
 *      tambien tengo que saber como se calcula la posicion del moal
 *      y tamb tengo que saber probar como funciona  usar el grid
 *      
 */



const Modal =React.forwardRef(function Base(props, ref){
    const {
        show=false, 
        onHide,
        container, 
        transitionDialogProps,
        children,
    
    }=props;
    const containerRef = useRef(null)
    const [exit, setExit] = useState(show)
    
    
    const handleShow = useEventCallback(()=>{
        // console.log("show", show)
    })
    const handleBackdrop = useEventCallback((e)=>{
        // console.log("eventAway::handleBackdrop ")
    })
    // handle exit es el metodo encargado de desmontar todos los components
    // es llamado desde la transition,
    // la cosa es que se tiene que cambiar la props show para cambiar desparezca
    const handleExit = useEventCallback((e)=>{
        // console.log("termina la tx")
        setExit(true)
    })

    //este es el event click away
    const backdropHandleClick = useEventCallback((e)=>{
        if(e.target !== e.currentTarget)return
         if(onHide){
            onHide(e)
         }
        
    })



    useEffect(()=>{
        if(!show && !containerRef )return;
        handleShow();
    },[show])




    const [mountedRoot, setMountedRoot] = useState(null)
    // como añadir el container externo que permite obtener la referencia
    useEffect(() => {
      setMountedRoot(container)
    }, [container])

    // console.log("exit", containerRef)
       // if(exit||show)return null;
    


// esto es lo del dialog,
// creo la funcion : si tiene transation en las props llamo a la funcion
// si no tb llamo a la funcion la diferencia es que no llleno con las props de la transition
    const dialogElement = (transitionDialogProps)=>(<div style={{ 
                            
                            //margin:'1rem 6rem',
                            
                            
                            zIndex:-100, // lo uso para el drawer slider. el slider esta por debajo  del boton
                            
position:'absolute',
        boxSizing:'border-box',
                            background:"transparent",
                            ...transitionDialogProps,
                            }}>{children}</div>)


    const dialog = transitionDialogProps  ? (
        
            <Transition  in={!!show} appear timeout={duration} unmountOnExit  onExited={()=>handleExit()}>
                {
                    (state ) =>{
                        
                        return dialogElement({...defaultStyle,
                            ...transitionStyles[state]})
                        
                    }
                }
            </Transition>
        
    ) : (
        dialogElement({}) 
    );





    //toca el backdrop
    // https://react-bootstrap.github.io/components/modal/
    // https://github.com/react-bootstrap/react-overlays/blob/master/src/Modal.tsx
    // https://github.com/react-bootstrap/react-bootstrap/blob/master/src/Modal.tsx
    const backDrop = (
        <Transition  in={!!show} appear timeout={duration} unmountOnExit  onExited={()=>handleExit()}>
            
            {
                (state ) =>{

                    return (
                        <BackdropModal style={{ 
                            zIndex:-102, // lo tengo que poner lo mas abajo del todo
                            ...defaultStyle,
                            ...transitionStyles[state]}} onClick={(e)=>backdropHandleClick(e)} />
                    
                    )
                    
                    
                }
            }
            
        </Transition>
        
    )
          
    return (
        <>
        {ReactDOM.createPortal(
            <>{
               <>
               {dialog}
               {backDrop}

               </> 
            }</>,
            mountedRoot?mountedRoot.current:document.body

             
        ) }
        </>
    );

})
const Div = (props)=>{
    const {classes , ...rest}=  props;
    
    return (<div className={clsx(classes.root_div)} {...rest}> 
        <ul>
            <li>uno</li>
            <li>dos</li>
            <li>tres</li>
        </ul> 
    
    
        </div>)
}
const DivStyle = (theme)=>{
    return {
        root_div:{
            backgroundColor:'yellow',
            


        }
    }
    
};
const DivWithStyles = withStyles2({styles:DivStyle})(Div);
const TestModal =React.forwardRef(function Base(props, ref){
    const [open, setOpen] = useState(false)
    const containerRef = useRef( null)
    return (<>
            <button onClick={()=>{
                setOpen(!open)
            }}  style={{border:'1px solid black'}} >BUTTON</button>
            <div od="anchorref"ref={containerRef}></div>
            <Modal  show={open} onHide={()=>setOpen(!open)}  >
                {<>
                <DivWithStyles/>
                </>}
            </Modal>
        </>);
})

export{
Modal,
 TestModal
}