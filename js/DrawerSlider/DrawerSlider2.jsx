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
  import Slider from './../transitions/Slider/Slider'
  import {Modal} from './../Modal/Modal'
import useEventCallback from '../useEventCallback';




function getTrackTouchMouseEvent(event) {
    
    if (event.type === 'touchmove' || event.type==='touchstart') {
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





















  
  const MiDiv  = ()=>(<div>addaslore Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequuntur atque animi totam, deserunt minima illo dolorum culpa, laboriosam beatae quod optio vero repellendus adipisci laudantium dolor at voluptatem placeat facere! </div>)
  const styleDrawerSlider = (theme)=>{
      return{
            drawer_slider_root_temporary:{
                boxShadow:theme.shadows(5),
            },
            drawer_slider_root_fixed:{
                flex : '0 0 auto',
            },
            drawer_slider_root:{
                
                background:"white",
                display:"flex",
                position:'fixed',
                flex: '1 0 auto',
                background:"white",
                overflowY:'auto', // si hace el caso, desborda la altura saca la barra Y
                // boxShadow:"rgba(0, 0, 0, 0.2) 0px 8px 10px -5px, rgba(0, 0, 0, 0.14) 0px 16px 24px 2px, rgba(0, 0, 0, 0.12) 0px 6px 30px 5px",
                
                position:'fixed', 
            }, 
            
            drawer_slider_direction_left:{
               
                right:0, 
                left:'auto',
                height:'100%',
                flexDirection:'column',
            paddingRight : '16px',
            }, 
            drawer_slider_direction_right:{
                 
                left:0,
                right:'auto',
                height:'100%',
                flexDirection:'column',
                paddingLeft : '16px',

            }

      }
  }
  

/*
onHide sirve para que el backdrop sea sensible al click de modo que la superficie 
pueda se clickeable y se cierre usando un un click sobre el clcik
*/
  const DrawerSlider =React.forwardRef(function Base(props, ref){
      const {open ,
        drag=true, 
        variant='fixed', component: Component ='div', direction='right',  onHide, classes,children, ...rest} = props;
        const [indexCurrent, setIndexCurrent] = useState(0);
        const containerRef = useRef();
      const touchIdRef = useRef(); // permite reconcer solo un index
      const swipableRef = useRef({startX:0, currentX: -1, currentY: -1 , isSwipped:false,  isDragged:false, direction:-2,isReturnX:0,vx:0});
      const areaRef = useRef();
    const mounted = React.useRef(false);
    React.useEffect(() => {
      mounted.current = true;
    }, []);
    const handlerHide = useEventCallback((event)=>{
        if(onHide){
            onHide(event)
        }
    },[])

    const c = {
        [classes[`drawer_slider_direction_${direction}`]]: direction, 
        [classes[`drawer_slider_root_fixed`]]: variant===DrawerSliderVariant.fixed, 
        [classes[`drawer_slider_root_temporary`]]: variant!==DrawerSliderVariant.fixed, 
        
    }

    if(variant=='fixed'){
        return (
            <Component ref={ref} className={clsx(c, classes.drawer_slider_root)} {...rest}>
                            {children}   
            </Component >
        )
    }















    const getPositionIndex =()=>{
        
        return {startXX :  indexCurrent*500.0+swipableRef.current.startX  ,currentXX: swipableRef.current.currentX};
        
    }
    const setCurrentIndex =(index)=>{
        const translate =  parseFloat(index)  /   parseFloat(React.Children.count(children) )
          // console.log(translate)
          //console.log( "startX",   indexCurrent*500+swipableRef.current.currentX , 'currentIndex',  swipableRef.current.currentX)
             areaRef.current.style.transform=`translate(${-translate*100}%, 0)`
             areaRef.current.style.transition="transform 300ms ease 0ms";
             setIndexCurrent(index);
    }
    const handleSwipeEnd = useEventCallback((event) => {

        if (touchIdRef.current) {
            touchIdRef.current = null;
        }
        // swipable event type return :el swpable event permite 
        //  recuperar el estado de reposo y volver al lugar original
        if(swipableRef.current.isReturn==true && swipableRef.current.isSwipped==false ){
            console.log("RETURN_EVENT" , swipableRef.current.indexReturn)
            const sign =  -swipableRef.current.direction;
            setCurrentIndex(0)
            swipableRef.current.isReturnX = 0;
            swipableRef.current.startX = 0;
            swipableRef.current.vx =0;
            
        }
        
        else if(areaRef.current && swipableRef.current.isSwipped && swipableRef.current.isDragged===false ){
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
            
            swipableRef.current.vx =0;
            handlerHide(event)
        //  console.log("handleSwipeEnd::translate");
        //      containerRef.current.style.transform=`translate(${-translate*100}%, 0)`
        //      containerRef.current.style.transition="transform 100ms ease 0ms";
        }
        else if(areaRef.current && !swipableRef.current.isSwipped && swipableRef.current.isDragged ){
            console.log("DRAG_END")
            swipableRef.current.vx =0;
            // getPositionIndex()
            
            // containerRef.current.style.transform=`translate(${0}%, 0)`;
            //  containerRef.current.style.transition="transform 300ms ease 0ms";
        }

        swipableRef.current.isSwipped = false
        swipableRef.current.isDragged = false
        swipableRef.current.isReturn = false;
        
        
        
        
        
        // 
        
        if(drag===true && variant === 'temporary' ){
            areaRef.current.removeEventListener('mouseup', handleSwipeMove);
            areaRef.current.removeEventListener('mousemove', handleSwipeMove);
            areaRef.current.removeEventListener('mousedown', handleSwipeStart);
    
            areaRef.current.removeEventListener('touchend', handleSwipeMove);
            areaRef.current.removeEventListener('touchmove', handleSwipeMove);
            areaRef.current.removeEventListener('touchstart', handleSwipeStart);
        }
        

        return () => {
            if(drag===true && variant === 'temporary' ){
                areaRef.current.removeEventListener('mouseup', handleMouseUp);
                areaRef.current.removeEventListener('mousemove', handleSwipeMove);
                areaRef.current.removeEventListener('mousedown', handleSwipeStart);
            }
            
        }
    });
    // mide la velocidad de lso events y decide en funcion de ello que hacer.
    // cuando lo hace  marca en swipableRef lo que tiene que hacer en handleSwipeEnd.
    // si hay un 
            //event tipo SWEAP, : el gesto tiene suficiente velocidad
            //event tipo DRAG : no ha habido suficiente velocidad, 
            //event tipo RETURN : este evento obligar a reposar en el estado incicial, 
    // 
    const handleSwipeMove = useEventCallback((event) => {
        const { x, y } = getTrackTouchMouseEvent(event);
         const sign = Math.sign(x - swipableRef.current.currentX);
         const signY = Math.sign(y- swipableRef.current.currentY);
         
        
        const dx = Math.abs(x - swipableRef.current.currentX);
        const dy = Math.abs(y - swipableRef.current.currentY);
        const SWEAP_THREADHOLD =151;
        const isHorizontal = true;

        swipableRef.current.vx = swipableRef.current.vx + dx;
        console.log(swipableRef.current.vx);

        if (swipableRef.current.vx > SWEAP_THREADHOLD && (dx > dy) && isHorizontal && !swipableRef.current.isSwipped ) {
           
            
            const numChildren = React.Children.count(children)-1;
            
             console.log("SWIPPED")
            if(indexCurrent > numChildren){
                
                // setIndexCurrent(numChildren)
            }else if(indexCurrent <0){
                
                // setIndexCurrent(0)
            }else{
                const nchildren = React.Children.count(children);
                // console.log("SWEAP_START")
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
            event.preventDefault();
            // aqui no hay cambio de index, solo hay desplazamiento 
            swipableRef.current.startX += .25/100.0 * -sign;
               const translate =  swipableRef.current.startX ;
               const {startXX,currentXX}=getPositionIndex();
               
               //const tx = -(( (indexCurrent*300)/1500.0(translate*100));
               const tx = -translate*100;
               
            areaRef.current.style.transform=`translate(${tx}%, 0)`;
            //    containerRef.current.style.transform=`translate(${-translate*100.0}%, 0)`;
            areaRef.current.style.transition="transform 0ms ease 0ms" ;
             swipableRef.current.isDragged = true;
             swipableRef.current.isSwipped = false;
             
             
             // evita que el pointer no arrastre el slider mas alla del ancho del slider
             if(direction ===DrawerSliderVariant.direction.fromLeft ){
                if(swipableRef.current.startX<=0){
                    swipableRef.current.startX = 0;
                 }
             }else if(direction ===DrawerSliderVariant.direction.fromRight){
                if(swipableRef.current.startX>=0){
                    swipableRef.current.startX = 0;
                 }
                
             }
             
             swipableRef.current.isReturn = true;
                swipableRef.current.indexReturn = indexCurrent;
                swipableRef.current.vx =0;
            //   console.log("FALLA!", currentXX-swipableRef.current.isReturnX,currentXX,  swipableRef.current.isReturnX)
             if(swipableRef.current.startX>.4){
                 
                
                handleSwipeEnd(event)
                
                
             }
             
             
             
             
        }
        

        if(swipableRef.current.isSwipped!==true && !swipableRef.current.isDragged ){
            return;
        }
        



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
                swipableRef.current.vx =0;
                console.log("DRAG_START_OR_SWIPED")
                const { x, y } = getTrackTouchMouseEvent(event);
                
                   swipableRef.current.isReturnX = x;
                swipableRef.current.currentX = x;
                swipableRef.current.currentY = y;
                areaRef.current.addEventListener('mousemove', handleSwipeMove, { passive: false })
                areaRef.current.addEventListener('touchmove', handleSwipeMove, { passive: false })
                return;
        
            });




    const handleTouchStart = useEventCallback((event) => {})
    const handleTouchEnd = useEventCallback((event) => {})
    const handleMouseDown = useEventCallback((event) => {
        // console.log("handleMousedown")
         handleSwipeStart(event)
        


    })
    const handleMouseUp = useEventCallback((event) => {
        // console.log("handleMouseup")
         handleSwipeEnd(event)

    })
    useEffect(() => {
         // console.log(areaRef.current)

        // document.body.addEventListener("keydown" , handleKeyDownEnd);
        if(drag===true && variant === 'temporary' ){
            areaRef.current.addEventListener('mouseout', handleMouseUp); // cuando el mouse se va del area inmediatamente va al final dell event drag//
            areaRef.current.addEventListener('mousedown', handleMouseDown);
            areaRef.current.addEventListener('mouseup', handleMouseUp);
            areaRef.current.addEventListener('touchstart', handleTouchStart, { passive: false })
            areaRef.current.addEventListener('touchend', handleTouchEnd, { passive: false })
        }
        return () => {
            if(drag===true && variant === 'temporary' ){
            // document.body.removeEventListener("keyDown" , handleKeyDownEnd);
            areaRef.current.removeEventListener('mouseout', handleMouseUp);
            areaRef.current.removeEventListener('mousedown', handleMouseDown);
            areaRef.current.removeEventListener('mouseup', handleMouseUp);
             areaRef.current.removeEventListener('touchstart', handleTouchStart);
             areaRef.current.removeEventListener('touchend', handleTouchEnd, { passive: false })
            }
        }
    }, [])

    return (<Modal show={open}  onHide={handlerHide} >  
                <Slider  direction={direction} ref={ref}  in={open}>
                    <Component ref={areaRef} className={clsx(c, classes.drawer_slider_root)} style={{   }}{...rest} >
                    
           {children}

        
                            
               
                    </Component >
                </Slider>
            </Modal>)
    
  });


export  const DrawerSliderVariant  = {
    variant : {
        temporary : 'temporary',
        fixed : 'fixed',
    },
    direction : {
        fromLeft : 'right', 
        fromRight : 'left', 
    }

};

  export default withStyles2({ styles: styleDrawerSlider  })(DrawerSlider);