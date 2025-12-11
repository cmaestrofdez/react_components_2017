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
import * as ReactDOM from 'react-dom';
import Popper from 'popper.js';
import useForkRef from '../useForkRef';
import  setRef  from '../setRef'
import  {Fade}from '../transitions/TransactionWrapper'
import { Transition } from 'react-transition-group';
import {Portal} from './../Portal'
import MaterialUiPortal  from '../materialui/Portal/Portal'
import  Slide from '../transitions/Slider/Slider'

const useEnhancedEffect = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

const PopperBase = React.forwardRef(function Base(props, ref){
    const {disablePortal = false,
        transition=false, 
        container, 
        children, 
        open, 
        anchorEl:anchorRef, //el el elemento al que se va a añadir el popper
        ...rest
    } = props;



    /**
     * MAGIA NEGRA! obscurantismo neomedival
     * 
     * 
     */
    // mantiene la instancia de popper.js
    const popperRef = useRef(null);
    const handlePopperRef = useForkRef(popperRef, null);
  const handlePopperRefRef = React.useRef(handlePopperRef);
  useEnhancedEffect(() => {
    handlePopperRefRef.current = handlePopperRef;
  }, [handlePopperRef]);
    // mantiene la la instancia del elemento va a aparecer
    const tooltipref = useRef(null);
    

    // el div que esta cubierto con el portal es el ref ... es lo que saldra.
    const ownref = useForkRef(tooltipref, ref);





    
    // 
    //permite informar los childrens de que hay un cambio open/close para
    // comunicarlo a <Transaction in={}    />
    const [exit, setExit ] =  useState(true)     ;

        
    const handleOpen = useCallback(()=>{
        
        // esta es la 
        if(!anchorRef || !tooltipref.current || !open){
            return;
        }  
        // cada vez que queremos iniciar una instancia  de popper debemos borrar la instancia
        if(popperRef.current){
            popperRef.current.destroy();
            handlePopperRefRef.current(null);
        }
        
        // creamos la instancia
        const instance = new Popper(anchorRef, tooltipref.current,{
            placement:'top-end',
            
           
        });
        // la metemos handlePopperRefRef que permite usar la magia para copiarlo (usando una funcion ) para 
        handlePopperRefRef.current(instance)

        console.log("handlePopperRefRef::",handlePopperRefRef)
    },[anchorRef, open])


    
    // uva vez que copia la referecia enteonces el tooltip es copiado al oweref y ya se puede llamar al open el tooltip
    const handleRef = React.useCallback(
        (node) => {
            
          setRef(ownref, node)
          handleOpen();
          
        },[ownref,  handleOpen]);




    const handleEnter = ()=>{

    }
    
    const handleClose = ()=>{
        
        if(!popperRef.current){ 
            return;
        }
        popperRef.current.destroy();
        handlePopperRefRef.current(null)
    }
    const handleExited = ()=>{
        setExit(true);
        handleClose();
    }
    
    // cuaidado con esto, pues quita el popper !
    useEffect(()=>{
        if(!open){   
            handleClose();
        }        
    }, []);
    
    

    React.useEffect(() => {
        return () => {
          handleClose();
        };
      }, []);


      React.useEffect(() => {
        if (!open && !transition) {
          // Otherwise handleExited will call this.
          handleClose();
        }
      }, [open]);

    // console.log(open, exit)
    if(!open && (!transition || exit)){
         return null;
    }
    const childProps = {}
    childProps.transitionProps = {
        in:open,
        onEnter :  ()=>{        setExit(false);}, 
        onExited : ()=>{setExit(true), handleClose()}
        
    }
    //console.log(childProps)
    return (
        <MaterialUiPortal disablePortal={disablePortal} container={container}>
        <div id="container_toolitp"
             
             style={{
              display:!open && !transition?"none":null  // si ponemos el none la transicion es destruida si ponemos null, hay que añadir none
            }} ref={handleRef}>
            {typeof children ==='function' ? children(childProps) : children}
        </div>
        </MaterialUiPortal>
        
    )
})

const PopperTEST = ()=>{
    const [openPopper , setOpenPopper ]  = useState(false);
    const [mountedNode , setMountedNode ]  = useState();
    


//    tengo que arreglar el puto FADE 

    return (
        <>
        <button onClick={()=>{
            setOpenPopper(!openPopper)
            
        }}>SHOW OPEN</button>
        <div style={{width:'400px', border:'1px solid black'}}  onMouseEnter={(e)=>{
            setMountedNode(e.currentTarget)
            
            }}>Aqui el anchor El</div>

        <PopperBase open={openPopper}  anchorEl={mountedNode} transition>
            {({transitionProps})=>{
                // console.log(transitionProps)

                
                return (
                    <Fade {...transitionProps}  >
                        <div style={{background:'yellow', fontSize:'20px', padding:'18px'}} className={""}>The content of the Popper.</div>
                    </Fade> 
                
                )}
            }
        </PopperBase>
        </>
    )
    
}

 export{PopperBase, PopperTEST};