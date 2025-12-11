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

import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import {capitalize} from './../capitalize'


const styleIcons =  (theme)=>{
    return {
        root_icon:{
            flexSchrink:0,
            fill:'currentColor' ,
            
            
            display:'inline-block', // para colorcarlo en el centro hay que poner veritcalAlign=middle
            lineHeight:'1',
            width:'1em',
            height:'1em', 
        },
        cornerRadius :{
            cornerRadius : '50%',
        },
        sizeSmall:{
            fontSize:'1em' ,  // 15px
        },
        sizeMedium:{
            fontSize:'1.5em',  // 24px
        },
        sizeLarge:{
            fontSize:'2.0em' , // 32px
        },
        colorPrimary:{  
            fill:'rgba(255,255, 255,1)' ,
        },
        colorSecundary:{
            fill:'yellow' ,
        },
        

    }
}
// TODO: probar styles , no cambia el blanco
const SvgIconBase = React.forwardRef(function Base(props, ref){
    const { children, classes, className,  viewBox='0 0 24 24', size='small', cornerRadius = true, color='colorPrimary', ...other } = props;
    ;
    const c = {
        [classes[`size${capitalize(size)}`]]: true,
        [classes[`cornerRadius`]]: cornerRadius,
        [classes[`color${String(color)}`]]: true,
        
        
    }
    return <svg ref={ref}  viewBox={viewBox} className={clsx(classes.root_icon,c,className)} {...other}>{children}</svg>
});
const SvgIcon = withStyles2({styles:styleIcons})(SvgIconBase)

export{ SvgIcon};




