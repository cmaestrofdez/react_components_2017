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
import useEventCallback from '../useEventCallback';
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { transform, update } from 'lodash';




//https://github.com/oliviertassinari/react-swipeable-views/blob/v0.13.9/packages/react-swipeable-views/src/SwipeableViews.js
function getTrackTouchMouseEvent(event) {
    if (event.type === 'touchmove') {
        for (var i = 0; i < event.changedTouches.length; i++) {
            //  console.log("changedTouches[" + i + "].identifier = " + event.changedTouches[i].identifier);
            if (event.changedTouches[i].identifier == 0) {
                const touch = event.changedTouches[i].clientX;

                return { x: event.changedTouches[i].clientX, y: event.changedTouches[i].clientY }
            }
        }
    }


    return { x: event.pageX, y: event.pageY }

}
function calculePositionXY(touches) {
    return { x: touches[0].pageX, y: touches[0].pageY }
    //return {x:document.body.offsetWidth-touches[0].pageX ,y: document.body.offsetHeight-touches[0].pageY }
    // return {x:document.body.offsetWidth - touches[0].pageX ,y: document.body.offsetWidth - touches[0].pageY }
}

const styleDrawerSweap = (theme) => {
    return {

    }
}
function searchIndex(event){



}
const DrawerSweap = React.forwardRef(function Base(props, ref) {
    const { children, classes, ...rest } = props;
    const areaRef = useRef();
    const touchIdRef = useRef();
    const containerRef = useRef();
    const swipableRef = useRef({startX:0, currentX: -1, currentY: -1 , isSwipped:false,  isDragged:false, direction:-2});
    const [swipState , setSwipState ] = useState({ currentX: -1, currentY: -1 , isSwipped:false})
    const [indexCurrent, setIndexCurrent] = useState(0)
    
    const handlePaperRef = useCallback((instance)=>{
        console.log( "handlePaperRef", ReactDOM.findDOMNode(instance))     
        paperRef.current = ReactDOM.findDOMNode(instance)
    },[])

    const setCurrentIndex =(index)=>{
        const translate =  parseFloat(index)  /   parseFloat(React.Children.count(children) )
          // console.log(translate)
          //console.log( "startX",   indexCurrent*500+swipableRef.current.currentX , 'currentIndex',  swipableRef.current.currentX)
             containerRef.current.style.transform=`translate(${-translate*100}%, 0)`
             containerRef.current.style.transition="transform 300ms ease 0ms";
             setIndexCurrent(index);
    }
    const getPositionIndex =()=>{
        
        return {startXX :  indexCurrent*500.0+swipableRef.current.startX  ,currentXX: swipableRef.current.currentX};
        
    }
    const handleSwipeEnd = useEventCallback((event) => {
        
        if (touchIdRef.current) {
            touchIdRef.current = null;
        }
        // swipable event type return :el swpable event permite 
        //  recuperar el estado de reposo y volver al lugar original
        if(swipableRef.current.isReturn==true){
            console.log("RETURN_EVENT" , swipableRef.current.indexReturn)
            const sign =  -swipableRef.current.direction;
            setCurrentIndex(swipableRef.current.indexReturn)
            swipableRef.current.isReturnX = 0;
            swipableRef.current.startX = 0;

        }// 
        else if(containerRef.current && swipableRef.current.isSwipped && swipableRef.current.isDragged===false ){
            console.log("SWEAP_END", )
            // cambia la direccion del mov usando la informacion del handleSwipeMove
            const sign =  -swipableRef.current.direction;
            // limita el slider al ultimo child
            const isLastChild =  indexCurrent+1>=React.Children.count( children );
            if(!isLastChild){
                setCurrentIndex(indexCurrent+1 * sign)
                swipableRef.current.startX = 0; // de lo contario en el siguiente Drag event comenzaria en la ultima posicion
            }else{
                setCurrentIndex(indexCurrent+1 * sign)
                swipableRef.current.startX = 0; // de lo contario en el siguiente Drag event comenzaria en la ultima posicion
            }
            


        //  console.log("handleSwipeEnd::translate");
        //      containerRef.current.style.transform=`translate(${-translate*100}%, 0)`
        //      containerRef.current.style.transition="transform 100ms ease 0ms";
        }
        else if(containerRef.current && !swipableRef.current.isSwipped && swipableRef.current.isDragged ){
            console.log("DRAG_END")
            getPositionIndex()
            
            // containerRef.current.style.transform=`translate(${0}%, 0)`;
            //  containerRef.current.style.transition="transform 300ms ease 0ms";
        }

        swipableRef.current.isSwipped = false
        swipableRef.current.isDragged = false
        swipableRef.current.isReturn = false;
        //swipableRef.current.startX = 0;
        
        areaRef.current.removeEventListener('mouseup', handleSwipeMove);
        areaRef.current.removeEventListener('mousemove', handleSwipeMove);
        areaRef.current.removeEventListener('mousedown', handleSwipeStart);

        areaRef.current.removeEventListener('touchend', handleSwipeMove);
        areaRef.current.removeEventListener('touchmove', handleSwipeMove);
        areaRef.current.removeEventListener('touchstart', handleSwipeStart);

        return () => {
            areaRef.current.removeEventListener('mouseup', handleMouseUp);
            areaRef.current.removeEventListener('mousemove', handleSwipeMove);
            areaRef.current.removeEventListener('mousedown', handleSwipeStart);
        }

    })
    //https://github.com/oliviertassinari/react-swipeable-views/blob/v0.13.9/packages/react-swipeable-views/src/SwipeableViews.js
    const handleSwipeMove = useEventCallback((event) => {
        // event.preventDefault();

        const { x, y } = getTrackTouchMouseEvent(event);
         const sign = Math.sign(x - swipableRef.current.currentX);
         
        //console.log(Math.sign(x - swipableRef.current.currentX), x - swipableRef.current.currentX)
        // console.log("handleSwipeMove", x, y)
        const dx = Math.abs(x - swipableRef.current.currentX);
        const dy = Math.abs(y - swipableRef.current.currentY);
//         console.log(Math.sign(dx))

        const SWEAP_THREADHOLD = 5;
        const isHorizontal = true;

        ///  la idea: si el usaario ha hecho un gesto suficientemente veloz, es decir a soltado el mouse con una distanciaa lrga, 
        // o bien si ha hecho el gesto sufientente largo entonces iremos al handleSwipeEnd con swipableRef.current.isSwipped==true, y dragged=false... y cambiamos al siguiente index
        
        if (dx > SWEAP_THREADHOLD && (dx > dy) && isHorizontal && !swipableRef.current.isSwipped ) {
           
            
            const numChildren = React.Children.count(children)-1;
            
           //  console.log("SWIPPED")
            if(indexCurrent > numChildren){
                
                // setIndexCurrent(numChildren)
            }else if(indexCurrent <0){
                
                // setIndexCurrent(0)
            }else{
                const nchildren = React.Children.count(children);
                console.log("SWEAP_START")
                // indexCurrent+1==nchildren? 
                //     setIndexCurrent(indexCurrent +1):
                //     setIndexCurrent(indexCurrent -1);
                
                
                 
            }
            swipableRef.current.direction = sign;
            swipableRef.current.isSwipped = true;
            swipableRef.current.isDragged = false;
            
        
            handleSwipeEnd(event)
          
            return;
          
        }else{
            
            // aqui no hay cambio de index, solo hay desplazamiento 
            swipableRef.current.startX += .1/100.0 * -sign;
               const translate =  swipableRef.current.startX ;
               const {startXX,currentXX}=getPositionIndex();
               
               const tx = -(( (indexCurrent*500)/1500.0)*100.0+(translate*100));
               
            containerRef.current.style.transform=`translate(${tx}%, 0)`;
            //    containerRef.current.style.transform=`translate(${-translate*100.0}%, 0)`;
                  containerRef.current.style.transition="transform 0ms ease 0ms" ;
             swipableRef.current.isDragged = true;
             swipableRef.current.isSwipped = false;
             
             console.log(currentXX,swipableRef.current.isReturnX)
             console.log(currentXX-swipableRef.current.isReturnX)
             if(Math.abs(currentXX-swipableRef.current.isReturnX)>30){
                 
                swipableRef.current.isReturn = true;
                swipableRef.current.indexReturn = indexCurrent;
                
             }
             
             
             
             
        }
        

        if(swipableRef.current.isSwipped!==true && !swipableRef.current.isDragged ){
            return;
        }
        
        // console.log(x , "indexCurrent", "posiiconReal ",  indexCurrent*500+swipableRef.current.currentX ,  swipableRef.current.currentX)
      
        
        swipableRef.current.currentX = x;
        swipableRef.current.currentY = y;
        
        return;









        // TODOS:
        // tengo que hacer el rebote...creo que hay que usr el DRAG_START, DRAG_END para reconocer
        // si tiene que volver a la posicion inicial.
        // tengo que añadir otro child a ver como funciona. 
          // - ademas tengo qye calcular el tamaño de los childs ...el box y poder desplazar los childs
          // tengo que mirar en el drawer slider a ver si puedo meter esto y o hacerlo por seradao
        // -hay que mirar como se hace para el movil
        /*
            tb tengo que pensar en distintos escenarios:
                por ejemplo: tengo que buscar en un Drawer Slider
        */




    });
    const handleSwipeStart = useEventCallback((event) => {
//         event.preventDefault();

 
        if (!touchIdRef.current) {
            if (event.type === 'touchstart') {
                if (event.changedTouches.length) {
                    touchIdRef.current = event.changedTouches[0].identifier;
                    // console.log(touchIdRef)
                }

            }


        }
        console.log("DRAG_START_OR_SWIPED")
        const { x, y } = getTrackTouchMouseEvent(event);
        
        if(!swipableRef.current.isReturnX){
            swipableRef.current.isReturnX = x;
        }
        swipableRef.current.currentX = x;
        swipableRef.current.currentY = y;
        areaRef.current.addEventListener('mousemove', handleSwipeMove, { passive: false })
        areaRef.current.addEventListener('touchmove', handleSwipeMove, { passive: false })
        return;

    });

    const handleMouseDown = useEventCallback((event) => {
        // console.log("handleMousedown")
        handleSwipeStart(event)


    })
    const handleMouseUp = useEventCallback((event) => {
        // console.log("handleMouseup")
        handleSwipeEnd(event)

    })
    const handleTouchStart = useEventCallback((event) => {
        // console.log("handleTouchStart")
        handleSwipeStart(event)


    })
    const handleTouchEnd = useEventCallback((event) => {
        // console.log("handleTouchEnd")
        handleSwipeEnd(event)

    })
    // const handleTouchStart = useEventCallback((event)=>{})
    const handleKeyDownEnd = useEventCallback((event)=>{
        console.log("handleKeyDownEnd", event.code)
        
        switch(event.code){
            case 'ArrowRight':
                {
                    const isLastChild =  indexCurrent+1>=React.Children.count( children );
                    if(!isLastChild){
                        setCurrentIndex(indexCurrent+1)
                    }
                    
                    break;
                }
                
            case 'ArrowLeft':
                {
                    if(!indexCurrent-1<0){
                        setCurrentIndex(indexCurrent-1);
                    }
                    
                    break;
                }

            default:
                break;
                

        }
        
        
      
    })
    useEffect(() => {
        // console.log(areaRef.current)
        document.body.addEventListener("keydown" , handleKeyDownEnd);
        areaRef.current.addEventListener('mouseout', handleMouseUp); // cuando el mouse se va del area inmediatamente va al final dell event drag//
        areaRef.current.addEventListener('mousedown', handleMouseDown);
        areaRef.current.addEventListener('mouseup', handleMouseUp);
        areaRef.current.addEventListener('touchstart', handleTouchStart, { passive: false })
        areaRef.current.addEventListener('touchend', handleTouchEnd, { passive: false })
        return () => {
            document.body.removeEventListener("keyDown" , handleKeyDownEnd);
            areaRef.current.removeEventListener('mouseout', handleMouseUp);
            areaRef.current.removeEventListener('mousedown', handleMouseDown);
            areaRef.current.removeEventListener('mouseup', handleMouseUp);
            areaRef.current.removeEventListener('touchstart', handleTouchStart);
            areaRef.current.removeEventListener('touchend', handleTouchEnd, { passive: false })
        }
    }, [])
    // https://css-tricks.com/css-only-carousel/
    return <div ref={areaRef}  id="area"  onKeyDown={e=>console.log("e:", console.log(e))} className={Object.assign({},{})} 
        style={{ width: '500px', overflowX:"hidden", 
        height:'400px',
         background: "orange", position: "relative" }}{...rest}>
        <div ref={containerRef} id="container_slider_operation"  style={{ 
            //            transition:"transform 0ms ease 0ms",    

            flexDirection:'row',
            background: '#ff9999', 
            position:'absolute',
            display: "flex" ,
            transform:"translate(0%, 0)",
        
            }}>
           {children}

        </div>

    </div>
});
export default withStyles2({ styles: styleDrawerSweap })(DrawerSweap);