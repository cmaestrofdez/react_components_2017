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
import {Typos}  from './../typos'
import useScrollEvent from './../useScrollEvent'
import {IconButton} from './../ButtonBase/IconButton'
import Slider from './../transitions/Slider/Slider'

import Appbar from './Appbar';
const AppbarTest_1 = ()=>{
  
    return (<>
        

        <Appbar  elevation={4}  dense position={'sticky'}>
        <div style={{ padding:'0px 16px' , color:"white" }} > adsd</div>
        <div style={{padding:'0px 16px' }} > adsd</div>

        </Appbar>
        
        <div style ={{margin:' 0 auto' , width:'500px'}}>
        
        <div style={{height:'2000px',  maxWidth:"400px", width:"400px", margin:'52px 0 0 0'}}>
        <Typos  typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
        
            
            </div>
            </div>
        </>)
}

// el bar aparece y cuando muevo el scroll bar desaparece 
const AppbarAppearTest_2 = ()=>{
    
    const stateScrolBar = useScrollEvent()
    const [stateCollapse , setStateCollapse ]= useState(false)
    
    useEffect(()=>{
        setStateCollapse(stateScrolBar.state.trigger)

    },[stateScrolBar.state.trigger])
    return (<>
    
        
        <Slider appear={false} in={!stateScrolBar.state.trigger}>
        <Appbar   elevation={4}  dense position={'fixed'} style={stateScrolBar.state.trigger===true?{backgroundColor:'yellow'}:{backgroundColor:'blue'}}>
        <div style={{ padding:'0px 16px' , color:"white" }} > adsd</div>
        <div style={{padding:'0px 16px' }} > adsd</div>

        </Appbar> 
        </Slider>
        <div style={{height:'2000px',  maxWidth:"400px", width:"400px", margin:'52px 0 0 0'}}/>
                </>)
}

// cambiamos la densidad cuando el user cambia la barra.
// tm cambiamos la elevacion.
const AppbarAppearTest_3 = ()=>{
    
    const stateScrolBar = useScrollEvent()
    const [stateCollapse , setStateCollapse ]= useState(false)
    
    useEffect(()=>{
        setStateCollapse(stateScrolBar.state.trigger)

    },[stateScrolBar.state.trigger])
    return (<>
        
        
        <div style={{height:'2000px',  maxWidth:"400px", width:"400px", margin:'52px 0 0 0'}}/>
                </>)
}




const  AppbarTest = AppbarAppearTest_3;
export{
    AppbarTest
}