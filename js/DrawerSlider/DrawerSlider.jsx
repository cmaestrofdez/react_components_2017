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
      const {open ,variant='fixed', component: Component ='div', direction='right',  onHide, classes,children, ...rest} = props;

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

    return (<Modal show={open}  onHide={handlerHide} >  
                <Slider  direction={direction} ref={ref}  in={open}>
                    <Component className={clsx(c, classes.drawer_slider_root)} style={{   }}{...rest} >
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