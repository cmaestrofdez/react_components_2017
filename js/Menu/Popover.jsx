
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
    Children,
    
  } from 'react';
  import  ReactDOM from 'react-dom';
import { EventAwayListener } from './../EventAwayListener';
import setRef from '../setRef';
import useForkRef from '../useForkRef';
import {Fade} from './../transitions/TransactionWrapper';
import { withStyles2  } from '../styles/tinyStylesheetManager';
import { mergeStyles} from '../styles/mergeStyles';
import {PopperBase} from './../Popper/Popper'
import MaterialUiPortal  from '../materialui/Portal/Portal'
import   ownerDocument  from './../ownerDocument'
import   ownerWindow  from './../ownerWindow';
import  {Typos} from './../typos';
import { Grid } from './../gridflex';
import clsx from 'clsx';
import { auto } from '@popperjs/core';
import { sample } from 'lodash';




const stylePaperRef =(theme)=>{
  return {
    paperref_root : {
      boxShadow:theme.shadows(3),

      width:'200px', 
      position:'absolute',
      overflowX:'auto',
      //visibility:"hidden",
      minWidth: 16,
      minHeight: 16,
      maxWidth: 'calc(100% - 32px)',
      maxHeight: 'calc(100% - 32px)',

    }
  }
}

const PaperRef = React.forwardRef(function Base(props, ref){
  const{children ,classes  , ...rest}=props;
  const c = {
    
  };  
  
  return (
  <div className={clsx(classes.paperref_root, c)}   ref={ref} {...rest}>
              {children}
            

            
            
            
            </div>)
})

const Paper = withStyles2({styles:stylePaperRef})(PaperRef);













// formatea la posicion
function getPositionValue(rect){
  return {
      top:`${rect.top}px`, 
      left:`${rect.left}px`, 
      topOffset:`${rect.topOffset}px`, 
      leftOffset:`${rect.leftOffset}px`, 
     };


}
function getScrollParent(parent, child){
  let element  = parent;
  let scrollTop = 0;
  while(element &&  element !== parent){
    element =   element.parentElement;
    scrollTop += element.scrollTop;
  }
  return scrollTop;
}
function getAnchor(element){
  return typeof element === 'function' ? element() : element; 
}
// si en anchor existe y es un node element entonces retorna el anchor, 
// pero si no existe entonces retornamos el body del paper
function resolveAnchor( anchorEl, paperRef){
        let elementAnchor;
        if(anchorEl && anchorEl.nodeType === 1){
          elementAnchor = anchorEl;
        }else{
          elementAnchor =  ownerDocument(paperRef.current).body;
        }
        return elementAnchor; 
}

            
function  getOffsetTop (rect, type='center'){
            let  offset =  0 ;
            if(type ==='center'){
              offset    =-offset.width /2;
            }else if(type ==='left'){
              offset   = -offset.width;
            }
            return offset;
  

}
function  getOffsetLeft (rect, type='center'){
          let  offset =  0 ;
            if(type ==='center'){
              offset    =-rect.width /2;
            }else if(type ==='left'){
              offset   = -rect.width;
            }
            return offset;
}

// da el origen del elemnto, del tooltip  en funcion e la configuracion
function getOriginElement(element){
  const rect = element.getBoundingClientRect();
   return {
      top : getOffsetTop(rect),
      left : getOffsetLeft(rect)
   }

}
const Popover  =React.forwardRef(function Base(props, ref){
    const {
      transitionComponent = null,
      children, 
      anchorEl, 
      open, 
      anchorPosition = {
        x : 'center',
        y : 'center'
      },
      paperPosition = {
        x : 'center',
        y : 'center'
      },

      ...rest} = props;
    const mountedRef = React.useRef(false);
    const paperRef = useRef(null);
    const handlePaperRef = useCallback((instance)=>{
        console.log( "handlePaperRef", ReactDOM.findDOMNode(instance))
         
         paperRef.current = ReactDOM.findDOMNode(instance)
    },[])
    
    const getAnchorOffset = useCallback(( paperRef, anchorRef )=> {
      const anchorEl = getAnchor(anchorRef);
      
      

      const resolveEl =   resolveAnchor(anchorEl, paperRef);
      const resolveRect =  resolveEl.getBoundingClientRect();
      return {
        top :  resolveRect.top +  getOffsetTop(resolveRect), 
        left :resolveRect.left +  getOffsetLeft(resolveRect) 
      }
    })
    const getStyleElements = useCallback(( anchorEl, paperRef)=> {
       /// console.log();
       const rect = anchorEl.getBoundingClientRect();
      return       {
        h:rect.height,
        w:rect.width,
        top:rect.top, 
        topOffset: rect.top,// +verticalOffset(box),
        left:rect.left,
        leftOffset : rect.width//+horizontalOffset(box)
       }
    })
    const setStyleElement = useCallback(( )=> {
    })

    useEffect((a)=>{
    
     
         if(open  && anchorEl && paperRef.current){
         
          const r = anchorEl.getBoundingClientRect();
          const rpaper = paperRef.current.getBoundingClientRect();
          //console.log(r)
          const containerWindow = ownerWindow(anchorEl);
          const viewportInnerWidth = containerWindow.innerWidth;
          const viewportInnerHeight = containerWindow.innerHeight;
           console.log(containerWindow.innerWidth)
           console.log(containerWindow.innerHeight)
          
          //transform point 
          // transforma el punto del paper 
          const transoformPaperPointLEft = (paperRef, type='center')=>{
            const rpaper = paperRef.current.getBoundingClientRect();
            let  rpaperX =  0 ;
            if(type ==='center'){
              rpaperX    =-rpaper.width /2;
            }else if(type ==='right'){
              rpaperX   = -rpaper.width;
            }
            return rpaperX;
          }
          function  getOffsetLeftInner (rect, type='center'){
            let  offset =  0 ;
              if(type ==='center'){
                offset    =rect.width /2;
              }else if(type ==='right'){
                offset   = rect.width;
              }
              return offset;
            }



            // esto permite activar la auto correction , de modo
            // que calculo la posicion del paper obligando a respetar 
            // el viewport,
            // tengo que calcular cuando va a medir el bounding box del  paper:
            // t:top, left, (top+width, left) ,top+heght
            // despues tengo que saber si algo queda fuera del viewport, 
            // y despues tengo que corregirlo
            function correctPosition(){}
  
            const offsetAnchorLeft =  getOffsetLeftInner(r,'left');
            const offsetAnchorTop=  getOffsetTop(r);
          const rpaperX  = transoformPaperPointLEft(paperRef, 'right')


          let positionLeft =  r.left  +offsetAnchorLeft +rpaperX ;
          // console.log(`${r.left  +offsetAnchorLeft +rpaperX }px`)
          console.log(              positionLeft)
          if(!(positionLeft>16)){
            
          }
          // positionLeft+=positionLeft+132;
          console.log((r.left  +offsetAnchorLeft +rpaperX )< (viewportInnerWidth - 16))

          
          paperRef.current.style.left=`${positionLeft}px`;
          // mas o menos sample...tiene el probema que se monta en el punto normal y se renderiza y despues se recoloca...
          // debe ser hidden desde un principio y cuando termino de coloar el paper y lo puedo cambiar a visible
          // seguro que esto es una lucha con la transition
          paperRef.current.style.visibility="visible";
          
          
          
         }
         /*

         
          //transform point 
          const transoformPaperPointLEft = (paperRef, type='center')=>{
            const rpaper = paperRef.current.getBoundingClientRect();
            let  rpaperX =  0 ;
            if(type ==='center'){
              rpaperX    +=rpaper.left + rpaper.width /2;
            }else if(type ==='right'){
              rpaperX    += rpaper.width;
            }
            return rpaperX;
          }
          const trafoPaperLeft =  transoformPaperPointLEft(paperRef );
         */
         
        //     console.log("useEffect", anchorEl, open, paperRef.current.getBoundingClientRect())     
            
        //     // const rectPaper = getPositionAnchor(paperRef.current)

        //     // const rectAncla = getPositionAnchor(anchorEl)
        //      paperRef.current.style.backgroundColor='black';
           
        // }
       
    },[open])
    
return (
     <PopperBase disablePortal={true} open={open} transition {...rest}>
            {({transitionProps})=>{
                 
                 return (
                  <Fade {...transitionProps}  >
              
                      <Paper id="paper" ref={handlePaperRef}>
                      
                        {children}    
                      
                        </Paper>  
                  </Fade> 
              
              )}
            }
              
              
      </PopperBase>
        );
})



const GridTemplate = ()=>(<Grid  style={{margin:'10px'}} container>
  <Grid xs={12} md={6}>    
    Lorem ipsum dolor sit,at?
  </Grid>
  <Grid  xs={12} md={6} >    
    Lorem ipsum dolor sit 
  </Grid>
  </Grid>
  );






const TestPopover = ()=>{
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [openPopper , setOpenPopper ]  = useState(false);
    const [mountedNode , setMountedNode ]  = useState();

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
  
    const handleClose = () => {
      setAnchorEl(null);
    };
  return(
    <div>
    <button style={{background:'yellow', margin:'16px', padding:'16px'}}  onClick ={(e)=>{
        setOpenPopper(!openPopper)
        setMountedNode(e.currentTarget)}}>SHOW OPEN</button>
        
        <Popover anchorPosition={{x:'center', y:'center'}} paperPosition={{x:'center', y:'center'}} open={openPopper} anchorEl={mountedNode}><GridTemplate></GridTemplate></Popover>
        
    </div>

  )
}
export {
    Popover, 
    TestPopover

}