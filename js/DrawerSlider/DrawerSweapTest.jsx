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
  import  ReactDOM from 'react-dom';
  import  {withStyles2} from './../styles/tinyStylesheetManager';
  import clsx from 'clsx';
  import DrawerSweap from './DrawerSweap';



  import SwipeableViews from 'react-swipeable-views';

  const styles = {
    slide: {
      padding: 15,
      minHeight: 100,
      color: '#fff',
    },
    slide1: {
      background: '#FEA900',
    },
    slide2: {
      background: '#B3DC4A',
    },
    slide3: {
      background: '#6AC0FF',
    },
  };



  
const MyComponent = () => (
  <SwipeableViews>
    <div style={Object.assign({}, styles.slide, styles.slide1)}>
      slide n°1
    </div>
    <div style={Object.assign({}, styles.slide, styles.slide2)}>
      slide n°2
    </div>
    <div style={Object.assign({}, styles.slide, styles.slide3)}>
      slide n°3
    </div>
  </SwipeableViews>
);


/*
 return (<div id="root"  style={{width:'500px', position:"relative"}}>
      <div id="area" style={{display:"flex", flexDirection:'row', position:'absolute'}}>
          <div id="item_0" style={{position:"relative",  width:'450px' ,  }}>s</div>
          <div id="item_1" style={{position:"relative",  width:'450px' ,  }}>s</div>
      </div>
    </div>)
*/
  const DrawerSweapTest =()=>{
    
    return (
      <>
      <MyComponent/>
    <DrawerSweap>
    
              <div id="item_0" style={{position:"relative", width:'500px' ,height:'400px', background:"pink",
                "userSelect": 'none', // user-select evita que haya seleccion
                
                }}>
                  <span  style={{fontSize:'65px'}}>
                  0
                  </span>
              </div>
              <div id="item_1" style={{position:"relative", width:'500px' ,height:'400px',  "userSelect": 'none',background:"yellow"}}>
                  <span  style={{fontSize:'65px'}}>
                  1
                  </span>
              </div>
              <div id="item_2" style={{position:"relative", width:'500px' ,height:'400px',  "userSelect": 'none',background:" tea"}}>
                  <span  style={{fontSize:'65px'}}>
                  2
                  </span>
              </div>
            
    </DrawerSweap>
    </>)
    return ;
    
  }
  export{
    DrawerSweapTest
  } 
  
  
