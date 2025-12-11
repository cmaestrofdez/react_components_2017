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
import { capitalize} from './capitalize'
import * as ReactDOM from 'react-dom';
import { withStyles } from './styleSheets'
import {transition, duration_enum, easing_enum} from './transitions/transitions'
import clsx from 'clsx';
import { reponsiveProp } from './createTypography';
import { isArrayBuffer } from 'lodash';
import { useEventListener } from './useEventListener';
import { EventAwayListener } from './EventAwayListener';
import { useMountedRef } from './useMountedRef';
import { Portal, TestPortal  } from './Portal';

import { Grid } from './gridflex';
import { Typos } from './typos';
import { TestImage } from './image/useImage';
import { stat } from 'fs';
import { validate } from 'graphql';
import { LOG_TREE } from './logTree';

import  useEventCallback from './useEventCallback';
import { EntityStore } from '@apollo/client/cache/inmemory/entityStore';

import  {useReducerWithEmitEffect, emitEffect}  from './useReducerWithEmitEffect'

import {  Transition } from 'react-transition-group';
import useForkRef from './useForkRef';

import { Grow } from './transitions/TransitionBase';
import { withStyles2 } from './styles/tinyStylesheetManager';
import { mergeStyles } from './styles/mergeStyles';
//import { TestModal } from './Modal/index'



function thereducer(state, action) {
    let calculation = `${state} + ${action} = ${state + action}`;
 //   _log.push(`reduce: ${calculation}`);
   emitEffect(() => {
     // log.push(`effect: ${calculation}`);
   });
   return state + action;

}


/*
empezar una nueva forma teniendo en cuenta el useLayoutEffect  para que se actualize
el context debe includir los dispath para el cambio del state, y deben poder siempre se escuachados por el effect de las clases debo mirar con especial cuidado que no exista una viaja version del objjecto
para dar de alta a los elementos dentro de la forma  de sebe hacer 1.que el comp este montado(usando un isMounted) y cuando este comtando se llama al la fucntion del context que permitra meter como parametro el 
ref del componente 


*/
function red1(state, action){
    
    console.log("--", action.type)
    const newon = Object.assign({...state , cnt:state.cnt + action.cnt})
    return newon;
}



function AppBoxBtin() {
    
    let [state, dispatch] = useReducer(red1,{cnt:0})
    useLayoutEffect(()=>{
        console.log("state.."+state.cnt)
    }, [state.cnt])
    
    return <button   label="btn" onClick={(e)=>{
        console.log(e)
        dispatch({type:"dsada", cnt:1});
    }}>dale</button>;
    
  }

















const style = () => {
    return {
        root: {}
    }
}

const BoxBase1 = (props) => {
    const {
        ref,
        children,
        miprop,
        Component = 'div',
        ...others
    } = props;

    useCallback(() => {
        console.log("callback")
    })
    useEffect(() => {
        console.log("useEffect")
        console.log(ref)
        return () => { console.log("useEffect:outt") }
    }, [miprop])
    const c = {

    }

    return <Component className={clsx(c)} {...others}>{children}</Component>
}

const BoxBase = React.forwardRef(function Base(props, ref) {
    return <div></div>
})

const styleMi = (style) => (Component) => {
    const WithSome = React.forwardRef(function Base(props, ref) {
        const mref = useRef();
        useEffect(() => {

        }, [style]);
        return <Component />
    });
    return WithSome;
}
// const Box =  withStyles({style})(BoxBase);
const Box = styleMi(style)(() => (<div />));


const defaultTarget = typeof window !== 'undefined' ? window : null

function useTrigger(opts) {
    const { target = defaultTarget } = opts;
    const [stateTrigger, setStateTrigger] = useState(false)

    React.useEffect(() => {

        target && target.addEventListener('click', () => { });
        // target.addEventListener('click', ()=>console.log("click"));
        // setTrigger(true)
        return () => {
            target.removeEventListener('click');
            setTrigger(false)

        }


    }, [target])
    return stateTrigger;
}
function TestUseTrigger() {
    const mref = React.createRef();
    const [pt, setPt] = React.useState({ clientX: 0, clientY: 0 });
    // const stateTrigger = useTrigger({target:mref.current});
    const [mouseActive, setMouseActive] = React.useState(false);

    useTrigger({});
    const mouseCallackDown = useCallback((event) => {
        console.log("mouseCallackDown", mouseActive, event)
        const { clientX, clientY } = event;

        setMouseActive(true)
    })
    const mouseCallackUp = useCallback((event) => {
        setMouseActive(false)
        console.log("mouseCallackUp", mouseActive)
    })
    const mouseCallackMove = useCallback((event) => {
        if (mouseActive) {
            console.log("move")
            const { clientX, clientY } = event;

            setPt({ clientX, clientY })

        }
    })
    const isMounted = useMountedRef();



    const mouseendCallack = useCallback((event) => {
        console.log("end mouseCallack")
        // setMouseActive(false)
    })



    // para que funcione el use Event listener tengo que copiar la ref al principio a otra ref
    // recurdo que es newref es inmutable y que el component no se renderiza cuando cambia 
    // de modo que puedo mandarla al use event listener
    const newref = useRef();
    useEffect(() => {
        newref.current = mref.current;
    }, [mref])


    //   https://github.com/oliviertassinari/react-swipeable-views/blob/7666de1dba253b896911adf2790ce51467670856/packages/react-swipeable-views/src/SwipeableViews.js#L129
    //file:///C:/Users/cmfdez/Desktop/CODE/reacttypescript0/my-app/src/CSSThings/UIComponts/Slider/Slider.tsx

    useEventListener("mousedown", mouseCallackDown, newref.current);
    useEventListener("mouseup", mouseCallackUp, newref.current);
    useEventListener("mousemove", mouseCallackMove, newref.current);
    return <div style={{ width: '400px', height: '300px', display: "block" }} ref={mref}>{pt.clientX}, {pt.clientY},  {String(mouseActive)}</div>
}
function MainBox(props) {
    return <EventAwayListenerTest />
}


const EventAwayListenerTest = () => {
    return <EventAwayListener eventHandler={"onClick"} eventAway={(e) => { console.log("fuera!") }}><div style={{ width: '400px', height: '300px', display: "block", background: "red" }} >cosa roja</div></EventAwayListener>
}








const DivNoAchor = React.forwardRef((props, ref) => {
    const { onClickHandler , children } = props;
    return <div onClick={() => { }} style={{
        color: "white",

        background: "rgba(0,0,0,.8)",
        width: '100%',
        height: '100%',
        zIndex: '10',
        top: '0',
        left: 0,
        position: 'fixed',
    }}><div ref={ref} >
        
            <Grid container  style={{margin:"32px"}}>
                <Grid xs={12} md={6}   >
                    <Typos   style={{ padding:"16px", background:"white", color:"black"}} typeVariant={"h1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, harum impedit iure ea aliquam pariatur consequuntur deserunt necessitatibus illo nam esse ex voluptatem distinctio incidunt, quibusdam aut odit placeat nesciunt?
                    </Typos>
                </Grid>
                <Grid xs={12} md={6}   >
                    <Typos   style={{ padding:"16px", background:"white", color:"black"}} typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, harum impedit iure ea aliquam pariatur consequuntur deserunt necessitatibus illo nam esse ex voluptatem distinctio incidunt, quibusdam aut odit placeat nesciunt?
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, harum impedit iure ea aliquam pariatur consequuntur deserunt necessitatibus illo nam esse ex voluptatem distinctio incidunt, quibusdam aut odit placeat nesciunt?
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, harum impedit iure ea aliquam pariatur consequuntur deserunt necessitatibus illo nam esse ex voluptatem distinctio incidunt, quibusdam aut odit placeat nesciunt?
                    
                    </Typos>
                    
                </Grid>

            </Grid>
        </div>
    </div>
})
function PortalTest() {
    
    const mref = useRef(null);
    const [showPortal, setShowPortal] = useState(true);
    return (<>
        <div id={"portal_container"} ref={mref}></div>
        {showPortal && <Portal onRender={() => { }} container={mref}>

            <EventAwayListener eventHandler={"onClick"} eventAway={(e) => { setShowPortal(false) }}>
                <DivNoAchor >
                    
                </DivNoAchor>
            </EventAwayListener>

        </Portal>}
    </>)
}



const FormEx = ()=>{
    const formCtx  =  useContext(formContext)
    const  inputRef = useRef();
    const onSubmitHandler =  useCallback((e)=>{
        console.log("onSubmitHandler", e, e.target)
        
        e.preventDefault();


    });
    const onChangeHandler =  useCallback((e)=>{
        // console.log("onSubmitHandler", e, e.target === inputRef.current)
        console.log("onSubmitHandler", e.target.value)
        formCtx.onChange("")
        e.preventDefault();


    });

    return (
        <div style={{
            
            display:"block", 
            display:"flex",
            justifyContent:"center",
            border:'1px solid rgba(0,0,0,0.2)',
         }}>

        
        <form onSubmit={onSubmitHandler}>
        <label style={{margin:'8px'}} htmlFor={"labele"}>Nombre</label>
        
            <input 
            onChange={onChangeHandler}
            defaultValue={"valor estandar"}
            ref={inputRef}
            style={{
                
                boxSizing:'content-box',
                font:'inherit',
             display:"block",
                background:"rgba(0,0,0,0,.2)",
                border:'1px solid rgba(0,0,0,0.2)',
                borderRadius:'2px',
               padding:'8px',
             letterSpacing:'inherit', 
             }} type="text" id="labele"/> 
        
       
        
        <input style={{ 
            cursor:'pointer',
            color:"white",
            width:'100%',
            margin:'8px 0',
            padding:'8px',
            backgroundColor:' #4CAF50'}} type="submit" label="submits"/> 
        </form>
        
        </div>)
}
// let formContext ;
// yo creo qye aqui mas o menos
// file:///C:/Users/cmfdez/Desktop/CODE/reacttypescript1/myapp/src/compontent/FormControlContext.jsx
// tengo que saber que hace exactamente

// https://github.com/mui-org/material-ui/tree/v3.x/packages/material-ui/src/FormControl



const Types={
    PET: 'PET',
    COLOR: 'COLOR',
    SET_VALUES : 'SET_VALUES',
    SET_ERROR : 'SET_ERROR',
    SET_INITIAL_VALUES:'SET_INITIAL_VALUES',
}
const reducer = (state, action) => {
    // console.log(state, action)
    switch (action.type) {
      case Types.PET:
        {
        
            
       //  console.log(newstate)
       return Object.assign({...state});;
        }
      case Types.COLOR:
      {
     //    console.log(state)
     return Object.assign({...state});;
        
      }
      case Types.SET_VALUES :{
        // const {values, ...oldstate } =  state;
        
        // state.values[action.name]={valueFields:action.value}
        // LOG_TREE(state)
        // console.log(JSON.stringify(state))
        
        return Object.assign({...state});;
      }
      case Types.SET_VALUES :{
        return Object.assign({...state});;
      }
      case Types.SET_INITIAL_VALUES :{
          
          const {initialValues} = action;
          // console.log('SET_INITIAL_VALUES', initialValues)
          ;
        // return {...state, ...initialValues};
        return Object.assign({...state}, {...initialValues})
      }
      case Types.SET_ERROR :{
          
        
        const {nameField} = action;
        
        console.log( "------SET_ERR")
        const newState = Object.assign({...state}, {err:nameField });
        console.log( newState)
        console.log( "END------SET_ERR")
        
      return newState;
    }
    
    }
}

const initialState = {
    
    values : {
        fname :"cmf",
        sname : "mae"

    },
  }
const MiCtx = React.createContext();
const MiCtxProvider = MiCtx.Provider;
const MiCtxConsumer = MiCtx.Consumer;
function useMiContext(props){
   
    const [state, dispatch] = useReducer(reducer, initialState)
    
    // guarda los registros de los inputs usando el context.
    const fieldRegisterArrRef =  useRef({})
    const validateRefs =  useRef(false)
    const mifn =  useEventCallback((args)=>{
        console.log("mifn",state)
        // dispatch({value:"unossss"+ Math.random(), type:Types.COLOR})
    });
    // esta function es manda a al contexto de modo que los hijos puedan declarar su estado
    const fieldRegister = useCallback((name, mifuncvalidation, ref)=>{
        
        dispatch({type:Types.SET_VALUES, name, value: ref.value })
        fieldRegisterArrRef.current[name] = {
            validatationFuncion : mifuncvalidation ,
            ref

        }
        fieldsValidateCallback()
    }, []);
    const fieldsValidateCallback = useEventCallback(()=>{
        
        Object.keys(fieldRegisterArrRef.current).filter((k)=>{
            
            if(typeof fieldRegisterArrRef.current[k].validatationFuncion==='function') {
                
                const  res = fieldRegisterArrRef.current[k].validatationFuncion(fieldRegisterArrRef.current[k].ref.value);
                // 
           
                if(!res){
                    
                    console.log("res---error en el campo ", fieldRegisterArrRef.current[k].ref, res)
                    dispatch({type:Types.SET_ERROR, nameField:k,value:res})
                    
                }
            } 
        })
    }, []);


        
    

    //  quizas esto recorra los fields registrados y pueda llamar a la funcion de validacion ...! 
    //  https://github.com/formium/formik/blob/master/packages/formik/src/Formik.tsx
    //  https://github.com/formium/formik/blob/master/packages/formik/src/Field.tsx
    //  https://github.com/formium/formik/blob/master/packages/formik/src/FormikContext.tsx
    const submitHandlerCall =  useCallback(()=>{
        
        fieldsValidateCallback();

    }, []);

    const ctx = {
        initialValues : {values:{...state.values}},
        mifn,
        fieldRegister, 
        submitHandler:()=>{
            // dispatch({action:"SET_SUBMIT_HANDLER"})
             submitHandlerCall()
        },
        resetHandler :()=>{
            // dispatch({action:"SET_RESET_HANDLER"})
            console.log("resetHandler")},
        errordisplay :()=>{        
             return (<div>errr</div>)}
    }
     return  ctx;
        
     

}
/*
    <MIBase initialValues={{nomre:""}}>
        <MiForm></MiForm>
    </MIBase>
*/
function MiBase (props){
    const {children, ...other} = props;
    const mictx =  useMiContext(other);

    return (<MiCtxProvider value={mictx}>{children}</MiCtxProvider>)


}

const FormControl = (props)=>{
    const {children,  initialValues , ...other}= props;
    const ctx = React.useContext(MiCtx)
    const [ _, dispatch ] = React.useReducer(reducer);
    const isMounted = useRef(false);
    useEffect(()=>{
        
        
    
        isMounted.current = true;
        return  ()=>isMounted.current = false;
    },[])
    // una vez montado tengo que mandar los valores iniciales a la reducer,,,
    // dlos metere en el contexto y despues lo repartire por los children
    useEffect(()=>{
        if(isMounted.current){
            dispatch({type:Types.SET_INITIAL_VALUES, initialValues:{...initialValues}});
        }
        
    }, [isMounted])
    return    ( 
        
        <form id="formcontrol" onSubmit={(e)=>{
            
            ctx.submitHandler()
            e.preventDefault();
            
                
            }} onClick={(e)=>{
                ctx.submitHandler()
                
                e.preventDefault();
                }}>
                    {}
            {children}
        </form>)

}
const FieldFormik = (props)=>{
    const {
        onBlur: blurHandler, 
        onFocus : focusHandler, 

        nameField, 
        disabled=false, 
        validatefn,  ...others} = props;
    // llamo a MiCtx donde entre cosas esta metida la funcion que me permite registrar este FieldFormik
    const ctx = React.useContext(MiCtx)
    // uso el onChange para cambiar el statod que permite cambiar el useEffect para llamar a fieldRegister y poder actualizarlo en la clase base (coordinadora)
    const [valueState , setValueState] = useState()
    const [errorState , setErrorState] = useState({})
    const [state, _] = useReducer(reducer)

    

    const blurHandlerCallback = useCallback((e)=>{
        if(blurHandler){
            blurHandler(e);
        }
    })
    const focusHandlerCallback = useCallback((e)=>{
        if(focusHandler){
            focusHandler(e);

        }
        // vacia el asunto
        if(refField.current)
          refField.current.value='';
    })
    
    const refField=useRef();
    //registra el input en el contexto-
    useEffect(()=>{
        ctx.fieldRegister(nameField, validatefn, refField.current)
        
    },[nameField, validatefn, valueState])
    // reconoce el initaial values por el nombre y lo mete en el input usando el ref
    useEffect(()=>{
        if(refField.current){
            Object.keys(ctx.initialValues.values).forEach((k)=>{
                if(k===nameField){
                    refField.current.defaultValue=ctx.initialValues.values[nameField];
                }
            })
            
        }
    },[refField])
    
    useLayoutEffect(() => {
        console.log("useEffect -asdsssssssssssssssssssssssssssssssssssssss-", state, ctx)
        
    }, [state]);
    
    
    return  <input onBlur={(e)=>blurHandlerCallback(e)} onClick={(e)=>focusHandlerCallback(e)} disabled={disabled} ref={refField} name={nameField} ref={refField}  type="text" onChange={()=>{setValueState(refField.current.value)}} {...others}/>
}
const FormControlEx = (props)=>{
    
    
    /*
falta añadir el error , y como func

    */



    
    return(<MiBase>
            <FormControl  initialValues = {{fname:"mifndesdeel control", sname:"mifncontrols"}}>
            <FieldFormik 
                onBlur={
                    (e)=>console.log("blur",e)
                }  
                onFocus={
                    ()=>console.log('focus')
                } 
                nameField="fname" validatefn={(contentValue)=>{
                    
                 return contentValue !== 'err';
            }} defaultValue="name" style={{border:"1px solid black"}} />
      
            <FieldFormik nameField="sname" 
                validatefn={(contentValue)=>{
                    // console.log("validationfn ,"+contentValue)
                    return true;}} defaultValue="snames" style={{border:"1px solid black"}} />
            <input type="submit"  label="labelsubmit"/>
            
            </FormControl>
        </MiBase>)

}





// const TransitionBase = React.forwardRef(function Base(props, ref){
//     const styleBase = {
//         position:"absolute", 
//          left:'-100px',
//         display:"inline-block", backgroundColor:"yellow", };
//     const styleTransition = {
//         entered:{
//             left:'0px',
//         }
//     }
//     const {style, inProp, children, ...other} = props;
//     const divref = useRef(null);
//     const handleRefOwn = useCallback((instance)=>{
//          divref.current = ReactDOM.findDOMNode(instance)
         
//     },[])

//     const handleRefIntermediary = useForkRef(children.ref, handleRefOwn);
//     const handleRef = useForkRef(handleRefIntermediary, ref);
    
//     const updatePostion = useCallback(()=>{
//       // console.log('newposition or  update position', divref, divref.current.getBoundingClientRect())
//       const rect = divref.current.getBoundingClientRect();
//       const computedStyle = window.getComputedStyle( divref.current);

//       console.log(rect, computedStyle.getPropertyValue('align-content'))
//         divref.current.style.backgroundColor='red';
      

//     })
//     useEffect(()=>{
//         if(inProp===false){
            

//          //    console.log('si es falso, entonces tengo que ...', divref)
//             updatePostion();

//         }
//     },[inProp])
//     const handlerEnter = (node)=>{
        
//          // console.log("handlerEnters", node)
//     }
//     const handlerExit =  (node)=>{
//         // console.log("handlerExit", node)
//     }
//     const handlerEntering =  (node)=>{
//         // console.log("handlerEntering", node)
//     }
//     const handlerExiting =  (node)=>{
//         // console.log("handlerExiting", node)
//     }
//     const handlerExited =  (node)=>{
//         console.log("handlerExited", node)
//     }
// return(<Transition 
//     nodeRef={divref}
// onEnter={(node)=>{
    
//     handlerEnter(node)
// }}
// onExit={(node)=>{

//     handlerExit(node)
// }}
// onEntering={(node)=>{
    
//     handlerEntering(node);
// }}
// onExiting={(node)=>{
//     handlerExiting(node);
// }}

// onExited={(node)=>{
//     handlerExited(node)
// }}

// in={inProp} timeout={800} > 
// {(state, childProps) =>{
//     return React.cloneElement(children,{ref:handleRef})

// }}
// </Transition>)


// })
// const TransitionTest = ()=>{
//     const [inTx , setInTx] = useState(false);
//     // console.log(transition.transition('margin'))
//     console.log(transition(['padding','all'],{duration:duration_enum.duration_200}))
//     console.log(transition(['padding','all', 'transtionX'],{duration:duration_enum.duration_200, delay:200, }))
    
//     return (<>
//         <TransitionBase  inProp={inTx}><div>lelele</div></TransitionBase>
//         <br/>
//         <button type="input" style={{border:'1px solid black'}}   onClick={()=>{setInTx(!inTx)}}>esto es la leche</button>

//     </>
        
//     )
// }




const stylesTransitions ={
    exited :{
        opacity : 0
    }
}

const TransitionBase = React.forwardRef(function Base(props, ref){
    
    const {style, inProp, children,onEnter, onEntered, onEntering, onExit, onExited, onExiting , addEndListener, ...other} = props;
    const divref = useRef(null);
    const handleRefOwn = useCallback((instance)=>{
         divref.current = ReactDOM.findDOMNode(instance)
         
    },[])

    const handleRefIntermediary = useForkRef(children.ref, handleRefOwn);
    const handleRef = useForkRef(handleRefIntermediary, ref);
    
    const updatePostion = useCallback(()=>{
      // console.log('newposition or  update position', divref, divref.current.getBoundingClientRect())
    //   const rect = divref.current.getBoundingClientRect();
    //   const computedStyle = window.getComputedStyle( divref.current);

      // console.log(rect, computedStyle.getPropertyValue('align-content'))
        // divref.current.style.backgroundColor='red';
      

    })
    useEffect(()=>{
        // cuando se monta , antes de montarse buscamos sus props y lo 
        // actualizamos de modo que se inicia en la posicion que queremos
        if(inProp===false){
            

         //    console.log('si es falso, entonces tengo que ...', divref)
            updatePostion();

        }
    },[inProp])
    const handlerEnter = (node)=>{
        
        
        node.style.topOffset;
        node.style.transition=transition(['all'],{duration:duration_enum.duration_200, delay:200, });
        // node.style.background = "orange"
        node.style.opacity = 1;
        
        
          
        //   node.style.transition="all .3s ease";
        //   node.style.transform = "backgroundColor:orage";
    }
    const handlerExit =  (node)=>{
        
        node.style.topOffset;
        node.style.transition=transition(['all'],{duration:duration_enum.duration_200, delay:200, });;
        node.style.opacity = 0;
         console.log("handlerExit", )
    }
    const handlerEntering =  (node)=>{
         console.log("handlerEntering", node)
    }
    const handlerExiting =  (node)=>{
         console.log("handlerExiting", node)
    }
    const handlerExited =  (node)=>{
        console.log("handlerExited", node)
    }
return(<Transition 
    nodeRef={divref}
    onEntered={(node)=>{

    }}
onEnter={()=>{
    const node = divref.current;
    

    // console.log("handlerEnters",divref.current)
    handlerEnter(node)
}}
onExit={()=>{
    const node = divref.current;
     handlerExit(node)
}}
onEntering={(node)=>{
    
    // handlerEntering(node);
}}
onExiting={(node)=>{
    // handlerExiting(node);
}}

onExited={(node)=>{
    // handlerExited(node)
}}

in={inProp}  timeout={200} > 
{(state, childProps) =>{
    console.log(state)
    return React.cloneElement(children,{ref:handleRef, style: {
        ...stylesTransitions[state],
        visibility : state ==='exited' ? 'hidden':  '',
        ...children.props.style} ,...childProps})

}}
</Transition>)


})

const GridT =()=>
    (<Grid  container>
<Grid xs={12} md={6}>    
  Lorem ipsum dolor sit,at?
</Grid>
<Grid xs={12} md={6} >    
  Lorem ipsum dolor sit 
</Grid>


</Grid> )
const stylediv = {padding: "0px",
backgroundColor: 'green',

width: '50px',
height: '50px',
margin: '0 auto',}
const TransitionTest = ()=>{
    const [inTx , setInTx] = useState(false);
    // console.log(transition.transition('margin'))
    // console.log(transition(['padding','all'],{duration:duration_enum.duration_200}))
    // console.log(transition(['padding','all', 'transtionX'],{duration:duration_enum.duration_200, delay:200, }))
    
    return (<>
    
        {/* <TransitionBase  inProp={inTx}><div><GridT/></div></TransitionBase> */}
        <Grow inProp={inTx}>
                <div style={{...stylediv}}>
                    <span>esto es un span</span>
                    </div>
                    </Grow>
        
        <button onMouseLeave={()=>{setInTx(!inTx)}} onMouseOver={()=>{setInTx(!inTx)}} type="input" style={{border:'1px solid black'}}   onClick={()=>{setInTx(!inTx)}}>esto es la leche</button>

    </>
        
    )
}


const styleIcons =  (theme)=>{
    return {
        root_icon:{
            flexSchrink:0,
            fill:'currentColor' ,
            
            color:'red',
            display:'inline-flex',
            lineHeight:'1',
            
        },
        cornerRadius :{
            cornerRadius : '50%',
        },
        sizeSmall:{
            width:'16px', 
            height:'16px', 
        },
        sizeMedium:{
            width:'24px', 
            height:'24px', 
        },
        sizeLarge:{
            width:'32px', 
            height:'32px',
        },
        colorPrimary:{  
            fill:'rgba(0,0,0,1)' ,
        },
        colorSecundary:{
            fill:'yellow' ,
        },
        

    }
}
const SvgIconBase = React.forwardRef(function Base(props, ref){
    const { children, classes,  viewBox='0 0 24 24', size='medium', cornerRadius = true, color='colorPrimary', ...other } = props;
    ;
    const c = {
        [classes[`size${capitalize(size)}`]]: true,
        [classes[`cornerRadius`]]: cornerRadius,
        [classes[String(color)]]: true
    }
    return <svg ref={ref}  viewBox={viewBox} className={clsx(classes.root_icon,c)} {...other}>{children}</svg>
});
const SvgIcon = withStyles2({styles:styleIcons})(SvgIconBase)


const TestSvgIcon = ()=>{
    return(<>
        <SvgIcon size={"Small"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>
        <SvgIcon size={"Medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>
        <SvgIcon size={"Large"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>
     </>)
}

















const IconButtonStyle =(theme)=>{
    console.log(theme.typography.fontFamily)
    console.log(theme.typography.fontSize)
    console.log(theme.typography.fontWeightSemiBold)
    
    
    
    return {
        root:mergeStyles({
            backgroundColor:"orange",
            border:"0px solid black",
            lineHeight: '1.75', // sube o baja la posicion del texto
            borderRadius: "0%",
            letterSpacing: '0.02857em',
            display: 'inline-flex',
            
            justifyContent:'center',
            alignItems:'center',
    
            cursor:'pointer',
            margin:'2px',
            // boxShadow: '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)',    
            boxShadow : theme.shadows(4),
            
        },theme.typography.variants.body1),
        
        fonts:{

        },
        styleSpanInner:{
            // width:'100%', esto limita el tamaño del boton
            display:"inherit", // VIP: esto permite ajustar el svg al boton, de lo contrario por arte de magia se va a la mierda
            alignItems:"inherit",
            justifyContent:"inherit",
        //paddingLeft:'4px',

        }
    }
}




const IconButtonBase = React.forwardRef(function Base(props, ref){
    const  {children , startIcon, endIcon, onClick , classes, ...others} = props;
    const styleButton = {

       
        padding:'6px 6px', // el contenido del btn se hace mas pqueño, funciona bien
        
        
        
     //   minWidth:'85px', // esto tiene que ser mas  tamaño del texto + el icon (24px) // cuando no jhay spans deber quitarse
        
        
        
        
    }
    const stylespan = {
          // width:'100%',// esto limita el tamaño del boton
          
        display:"inherit", // VIP: esto permite ajustar el svg al boton, de lo contrario por arte de magia se va a la mierda
        alignItems:"inherit",
        //paddingRight:'4px',
        justifyContent:"inherit",
        
    }
    const styleSpanInner = {
        // width:'100%', esto limita el tamaño del boton
        display:"inherit", // VIP: esto permite ajustar el svg al boton, de lo contrario por arte de magia se va a la mierda
        alignItems:"inherit",
        justifyContent:"inherit",
        //paddingLeft:'4px',
    }
    
   
    
    
    const c = {
        [classes.root]:true,
    }
    const styleSpanInnerclx = {
        [classes.styleSpanInner]:true
    }
    const iconLeft = startIcon !== undefined ? <span id="left" className={clsx(styleSpanInnerclx)} >{startIcon}</span> : null;
    const iconRight = endIcon !== undefined ? <span id="right" className={clsx(styleSpanInnerclx)} >{endIcon}</span> : null;



    return <button label="ss" className={clsx(c)} onClick={onClick} style={styleButton}>  {iconLeft} <span className={clsx(styleSpanInnerclx)} style={stylespan}>{children}</span> {iconRight} </button>
})
const IconButton = withStyles2({style:IconButtonStyle})(IconButtonBase)





const IconButtonTest = React.forwardRef(function Base(props, ref){
    
    return (
        <>
        <IconButton  style={{borderRadius:"4px"}} onClick={()=>{console.log("asdkljads")}} startIcon={<SvgIcon   size={"medium"}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path></SvgIcon>}></IconButton>
        <IconButton  onClick={()=>{console.log("asdkljads")}} startIcon={<SvgIcon   size={"medium"}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path></SvgIcon>}>OPEN</IconButton>

        <IconButton  onClick={()=>{console.log("asdkljads")}} startIcon={<SvgIcon   size={"medium"}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path></SvgIcon>}>DELETE</IconButton>
        </>
    )
})


const Box_TestPortal2Impl = React.forwardRef(function Base(props, ref){
    
    return (
        <>
        <TestPortal/>
        </>
    )
})


const Box_TestModal = React.forwardRef(function Base(props, ref){
    
    return (
        <>
        <TestModal/>
        </>
    )
})





export {
    Box_TestModal,
    Box_TestPortal2Impl,
    IconButtonTest,
    SvgIcon,
    TestSvgIcon, 
    TransitionTest,

    AppBoxBtin,
    FormControlEx,
    TestImage,
    MainBox,
    TestUseTrigger,
    PortalTest,
    Box
}
