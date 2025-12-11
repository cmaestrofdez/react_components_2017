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
const styleCircularProgressionBase = (theme) => {
    return {
        circularProgression_root: {
            fontSize:12,
        },

        circularProgression_indetermineAnimation: {
            animation: " keyframes-dash-0-2-4 1.4s linear infinite",
        },
        circularProgression_circularDashAnimation: {
            animation: 'keyframes-circular-dash-0-2-5 1100ms linear infinite',
        },
        '@keyframes dash': {
            '100%': {
                transform: 'rotate(360deg)',
            },
        },
        '@keyframes circular-dash': {
            '0%': {
                strokeDasharray: '3px, 200px',
                strokeDashoffset: '0px',
            },
            '50%': {
                strokeDasharray: '100px, 200px',
                strokeDashoffset: '-15px',
            },
            '100%': {
                strokeDasharray: '100px, 200px',
                strokeDashoffset: '-120px',
            },
        },
    }

}
function patternLines(x, y){
    
   const outrender =  Array.from(Array(20).keys()).reduce((acc, val , index)=> {
       const xrang =  Math.random()*18;
        console.log(index*30)
        if(acc==0){
            return  `M ${x},${y} h 30 ,\n`
        }
        return  acc+`M ${x+(index-1)*43+xrang},${y} h 30 ,\n`
    })
    console.log(outrender)
    return outrender;
    return `M ${x} ${y}, h 200, M ${x+200+10} ${y+10}, h 200`
}
function patternRectangleBeziur(x, y){
    const r =  (Math.PI / 180)*90;
    Math.cos(r);
    return `M ${x} ${y}, L 200,${y}, M ${x+200} ${y+10}, L ${200} ${400}, M ${x} ${y}, C 0 200, 50 200, ${x+50} ${y}`
    return `M ${x} ${y}, L 200,${y}, M ${x+200} ${y+10}, L ${200} ${400}`

}
const CircularProgressionBase = React.forwardRef(function CircularProgressionBase(props, ref) {
    const {
        classes , 
        as :Component = 'span', 
        colorBackground, 
        colorForegound, 
        value,  // values fron 0 to 1
        className,  
        label,
        ...rest} = props;
    const c = {
       [classes[`circularProgression_root`]]:false,
       [classes[`circularProgression_indetermineAnimation`]]:false,
       // [classes[`circularProgression_circularDashAnimation`]]:true,
       

        
    }
    /*
stroke-dasharray="none"
stroke-width="2px"
    */
   
    const SIZE = 50;
    const RADIUS = 15;
    
    const styleTextLine = {
        stroke:'rgba(0,0,0,1)'
    }

    const d = (2.0*Math.PI*(RADIUS)).toFixed(3);
    const darrayOffset =  ((100-value)/100)*d;
    const classSpinAnimation = value === undefined ? "circularProgression_circularDashAnimation-0-2-3":null;
    return (<Component 
        className={classSpinAnimation}
        // className={clsx(c, className)} 
        style={{
        position:'absolute',
        height: `${SIZE}px`,
        width: `${SIZE}px`,
    }} ref={ref}>
        {value !== undefined && label===true ? (
               <span style={{display:'inline-block', 
               position:'absolute',
                 top:'50%',
                 left:'50%',
                 transform:'translate(-50%, -50%)',
                 fontSize:'10px',
             
         }}>{value.toFixed(0)}%</span>
        ) :  null}
        <svg
            style={{
                background:'#ff23ff11',
                display: 'inline-block',
                position:'relative',
                top:0,
                left:0,
                height: `${SIZE}px`,
                width: `${SIZE}px`,
            }} >
        

<circle id="circle2" 
            cx={SIZE/2} cy={SIZE/2} r={RADIUS}
            fill="none"
            stroke={colorBackground}
            strokeWidth="3"
    >


    </circle>
    {value !== undefined ? (<circle style={{strokeDasharray:`${d}px`, strokeDashoffset:`${darrayOffset}px`}} 
            id="circle2" 
            cx={SIZE/2} cy={SIZE/2} r={RADIUS}
            fill="none"
            stroke= { colorForegound }
            strokeWidth="3"

            
    >


    </circle>):null}

{/* https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Paths
https://codepen.io/lingtalfi/pen/yaLWJG
https://svg-path-visualizer.netlify.app/#M2%2C5%20C2%2C8%208%2C8%208%2C5 */}

{/* <line style={styleTextLine} strokeWidth={"15"} x1="0" y1="10" x2="500"  y2="10" stroke="black" 
    strokeDashoffset="50"
    strokeDasharray="500 5" />
<line style={styleTextLine} strokeWidth={`${15}`} x1="0" y1={`${50}`} x2="522"  y2={`${50}`} stroke="orange" 
    strokeDashoffset="12"
    strokeDasharray="156 13" />

<line strokeWidth={"15"} x1="0" y1="30" x2="522"  y2="30" stroke="green" 
    strokeDashoffset="50"
    strokeDasharray="45 5" />
<path strokeWidth={20} stroke="blue" d={patternLines(0,130)}>
    
</path>
<path strokeWidth={2} stroke="blue" d={patternRectangleBeziur(0,230)}>
    
</path>
<circle id="circle2" cx="200" cy="10" r="5"
            fill="red"
            stroke="red"
            strokeWidth="2"
    >


    </circle>
                <circle id="circle2" cx="200" cy="210" r="15"
                style={{strokeDashoffset: '11.434px', strokeDasharray: '325.584px'}}
            fill="none"
            stroke="red"
            strokeWidth="2"
    ></circle> */}
                {/* <path  stroke-width="1px" fill="none" stroke-dasharray="none"  stroke="currentColor" style={{color:'blue'}} 
                //A rx ry x-axis-rotation large-arc-flag sweep-flag x y
                // comiemza en M200 200, en anticlockwise mode termina en 200, 10,
                // x-axis-rotation:
                d="M200 200 A 1 1 1 1 0 200 10"/> */}
                {/* he first parameter is the large-arc-flag. It determines if the arc should be greater than or less than 180 degrees */}
                {/* <path  strokeWidth="1px" fill="none" strokeDasharray="none"  stroke="currentColor" style={{color:'blue'}} 
                //A rx ry x-axis-rotation large-arc-flag sweep-flag x y
                d="M200 20 A 1 1 1 0 1 200 10"/> */}
                {/* <path  stroke-width=".1px" fill="none" stroke-dasharray="none"  stroke="currentColor" style={{color:'blue'}} d="M2,16  l250,0"/>
                <path  stroke-width="1px" fill="none" stroke-dasharray="none"  stroke="currentColor" style={{color:'blue'}} d="M2,32  l250,0"/>
                <path stroke="currentColor" style={{color:'black'}} d="M14,4 L218,218"/> */}
            {/* <circle
                className={{}}

                viewBox={`0 0 ${size} ${size}`}
                cx={`${size / 2}`}
                cy={`${size / 2}`}
                r={`${size / 2 - 5}`}
                stroke={color}
                // stroke-width="thickness"
                strokeWidth="3"
            
                strokeDasharray={18}
                strokeDashoffset={22}
                fill="transparent">

            </circle> */}

        </svg>
    </Component>)
})
const CircularProgression = withStyles2({ styles: styleCircularProgressionBase })(CircularProgressionBase);
export { CircularProgression }