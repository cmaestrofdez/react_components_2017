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
    Fragment,
} from 'react';
import { stat } from 'fs';
import { useMountedRef } from './useMountedRef';
const CtxForm = React.createContext();
const CtxFormProvider = CtxForm.Provider;
const CtxFormConsumer = CtxForm.Consumer;

function formReducer(state, action){
    const newon = Object.assign({...state , cnt:state.cnt + action.cnt, err:action.err })
    return newon;
}


function useCtxForm(props, initialValues){
     
    console.log(initialValues)
    const [state, dispatch] = useReducer(formReducer, {cnt:0, initialValues})
    const refsArray = useRef({});
    const validationIinputFunctionArray =  useRef({})
    const addRefCb = useCallback((name, node, value)=>{
        refsArray.current[name]={node, value};
    });

    const validationSubmit = useCallback((name)=>{
        Object.keys(validationIinputFunctionArray.current).forEach((key)=>{
            const retvalue = (validationIinputFunctionArray.current[key])(refsArray.current[key].value)
            if(retvalue===undefined || retvalue === false){
                if(refsArray.current[key]){
                    console.log("llamamos al dispatch(err:blalbab", refsArray.current[key].value)
                }      
            }

        })

        dispatch({type:'error',err:"hola , si sale esto es que hay un error", cnt:1})
    });
    const registerValidationInputFunction = useCallback((name, validationIinputFunction)=>{
        // console.log("registerValidationInputFunction", validationIinputFunctionArray)
        validationIinputFunctionArray.current[name]=validationIinputFunction;
    })
    const ctx = {
        sum : ()=>(dispatch({type:"sum", cnt:1})),
        fieldRegister:(name, node, value)=>(addRefCb(name, node, value)),
        
        onSubmitHandler:()=> { validationSubmit()},
        fieldRegisterFunction:(name, validationInputFunction)=>  registerValidationInputFunction(name,validationInputFunction ),
        state:state
    };
    return ctx;
}



function FormBase(props){
    const {children, initialValues,  ...other} = props;
    const ctx =  useCtxForm(other, initialValues);

    return (<CtxFormProvider value={ctx}>{children}</CtxFormProvider>)
}
function FormControl(props){
    const ctx =  useContext(CtxForm);
    const {children, ...other} = props;
    
    return <form onSubmit={(e)=>{ctx.onSubmitHandler();e.preventDefault();}}>{children}</form>
}
function FormInput(props){
    const {
        validationFunction = (value)=>{return false},
        nameField, 
        ...other
    } = props;
    const ctx =  useContext(CtxForm);
    const isMounted  = useMountedRef();
    const [err, setErr] = useState({isErr:false,  err:''})
    const [valueState , setValueState] = useState()

    const refField=useRef(); 

    const onHandlerBlur = useCallback(()=>{

        
        if(valueState){
            console.log(valueState)
            refField.current.value=valueState;
        }else{
            refField.current.value=ctx.state.initialValues.nombredeinput;
        }
        
    });
    const onHandlerFocus = useCallback(()=>{
        if(valueState){
            
            refField.current.value=valueState;
        }else{
            refField.current.value="";
        }
    });

    useEffect(() => {
        
        ctx.fieldRegisterFunction(refField.current.name , validationFunction )
        ctx.fieldRegister(refField.current.name , refField.current , valueState)
    }, [refField, isMounted, valueState])
    
    const changeHandler = useCallback(()=>{
        
        setValueState(refField.current.value)
    },[refField])
    useLayoutEffect(()=>{
        // console.log(ctx.state.err)
        if(ctx.state.err){
            setErr({isErr:true, err:ctx.state.err});
        }
    }, [ctx.state])
    
    useLayoutEffect(()=>{
         console.log(ctx.state)
         
         
    }, [ctx.state])
    
    return (<Fragment>
        {err.isErr && (<div>msndeerror {err.err}</div>)} 
        <input  onFocus={(e)=>{onHandlerFocus(e)}} onBlur={(e)=>onHandlerBlur(e)} onChange={()=>changeHandler()} ref={refField}  onClick={()=>{ctx.sum()}} style={{border:'1px solid black'}}  type="text" name={nameField}  defaultValue={ctx.state.initialValues.nombredeinput} {...other}/>
    </Fragment> ) ;

    
    
}

function FormTestImpl(){

    return (
    <FormBase initialValues={{nombredeinput:"eso es el valor inicial"}}>
        <FormControl>
        <FormInput nameField={"nombre"} validationFunction={(value)=>{console.log("FormInput.err", value); return true;}} />
        <input type="submit" value="submit" />
        </FormControl>    
    </FormBase>)
}

export{

    FormTestImpl
}