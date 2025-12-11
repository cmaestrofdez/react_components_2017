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


import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { useImperativeHandle } from 'react';
const styleLinearProgressionBase = (theme) => {
    
    
    
    return {
        linearProgression_withLabel_root: {
            display: 'flex',
            justifyContent: 'center'

        },
        linearProgression_withLabel_bar_wrap: {
            flexGrow: 1,
            background: 'transparent',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
        },
        linearProgression_withLabel_bar: {
            display: 'block',
            width: '100%',
            height: '5px',
            
            position: 'absolute',
            background: 'blue',// color para el foreground
            
        },
        linearProgression_withLabel_bar_Content:{ //label 
            fontSize: '10px', 
            minWidth: '32px', 
            background: 'transparent', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center' 
        },
        linearProgression_root: {
            position: 'relative',
            display: 'flex',
            alignContent: 'center',


        },
        linearProgression_bar: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'blue',
            transform: 'scale(0%)',
            borderRadius: '3px',
            display: 'block',

        },
        linearProgression_bar_background: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            

            borderRadius: '3px',

        },
        linearProgression_bar_direction_left: {
            transformOrigin: 'left',
        },
        linearProgression_bar_direction_right: {
            transformOrigin: 'right',
        },
        linearProgression_bar_direction_indeterminate: {
            animation: 'keyframes-indeterminate1-0-2-9 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite',
            
            animationName: 'keyframes-indeterminate1-0-2-9',
            animationDelay: '1.15s',
        },
        
        '@keyframes indeterminate1': {
            //  |-----|---x-||-----||-----|
            '0%': {
              left: '-35%',
              right: '100%',
            },
            //  |-----|-----||-----||xxxx-|
            '60%': {
              left: '100%',
              right: '-90%',
            },
            '100%': {
              left: '100%',
              right: '-90%',
            },
          },
        //   keyframes-indeterminate1-0-2-9
    }

}
function clampValue(f, fmin, fmax) {
    if (f < fmin) {
        return fmin
    } else if (f > fmax) {
        return fmax
    } else {
        return f
    }

}

const LinearProgressionBase = React.forwardRef(function LinearProgressionBase(props, ref) {
    const {
        classes,
        as: Component = 'div',
        colorBackground,
        colorForegound,

        value,  // values fron 0 to 100
        className,

        direction = 'left',
        label = undefined, // 'left' | right | undefinied, // posicion de la label
        ...rest } = props;
    const c = {
        [classes[`linearProgression_withLabel_root`]]: true,
        [classes[`circularProgression_indetermineAnimation`]]: false,
        // [classes[`circularProgression_circularDashAnimation`]]:true,
    }

    /*
tengo que hacer seriamente la cosa con el unaa funcion que haga el el alpha mas bajo , 
    */
    const styleBufferBar = {
        transform: `scaleX(${clampValue(value, 0, 100)}%)`,
        backgroundColor:'rgba(0,255,0,1)',
    }
    const styleBufferForegroundBar = {
        backgroundColor:'rgba(0,255,0,.1)',
    
    }
    
    // expongo el api arriba... TODO:hay que hacer pueda hacer alo, parar ... etc
    React.useImperativeHandle(ref, 
       ()=>({
        start:()=>console.log("start"),
        end:()=>console.log("end"),
        pulse:(fn)=>{fn()} // la fn es metida  desde el padre . 
       })
    )

    // este es blocke cuando la linea es mostradada con un label 
    const withLabel = (
        <Component className={
            clsx(classes.linearProgression_withLabel_root)
        } ref={ref}{...rest}>
            {label === 'left' ? <div className={clsx(classes.linearProgression_withLabel_bar_Content)}>{clampValue(value, 0, 100)}%</div> : null}
            <div className={clsx(classes.linearProgression_withLabel_bar_wrap)} id="bar_wrapper">
                <span id="span_foreground" className={clsx(classes.linearProgression_withLabel_bar, { [classes[`linearProgression_bar_direction_${direction}`]]: true })} style={{ ...styleBufferBar }}></span>
                <span id="span_background" className={clsx(classes.linearProgression_withLabel_bar, { [classes[`linearProgression_bar_direction_${direction}`]]: true })} style={{ ...styleBufferForegroundBar }} ></span>

            </div>
            {label === 'right' ?  <div className={clsx(classes.linearProgression_withLabel_bar_Content)}>{clampValue(value, 0, 100)}%</div> : null}
        </Component>

    )
    // este es blocke cuando la linea es mostradada con un sin label 
    const withoutLabel = (<Component style={{ display: 'flex', justifyContent: 'center' }} ref={ref}{...rest}>

        <div style={{ flexGrow: 1,  display: 'flex', justifyContent: 'center', alignItems: 'center', position:'relative' }} id="bar">
            <span  style={{ display: 'block', width: '100%', height: '5px' }}></span>
            <span id="span_background"
                className={clsx(classes.linearProgression_bar_background)} style={{...styleBufferForegroundBar}}></span>
            <span id="span_background"style={{ ...styleBufferBar }} className={clsx(classes.linearProgression_bar, { 
                    [classes[`linearProgression_bar_direction_${direction}`]]: true, 
                    [classes[`linearProgression_bar_direction_indeterminate`]]: true, 
                })} id="bar"></span>
            
        </div>
    </Component>);
const toRender = label === undefined ?  withoutLabel : withLabel
return toRender
    //  TODO los linear progress : 
    
    //              tengo que arreglar los colores...  solo poner un color, para esto tengo que hacer una funcion que creae el background con alpha distinto
    //              tengo que hacer que funcione los keyframes
})
const LinearProgression = withStyles2({ styles: styleLinearProgressionBase })(LinearProgressionBase);

export { LinearProgression }