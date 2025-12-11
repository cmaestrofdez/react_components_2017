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
import { withStyles2 } from '../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { isNumber } from 'lodash';



const styleCard = (theme)=>{
    
     const card_elevation = {};

    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value)=>{
        card_elevation[`card_elevation_${value}`]={
            boxShadow:`${theme.shadows(value)}`
        }
    })
    const card_round = {};
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value)=>{
        card_round[`card_round_${value}`]={
            borderRadius:`${value}px`,
        }
    })
//     console.log(card_elevation)
    return {
        card_root:{
           overflow:"hidden",
        },
        card_round:{
            borderRadius:'2px'
        }, 
        ...card_elevation, 
        ...card_round, 
    }
}




const Card = React.forwardRef(function Base(props, ref){
const { 
    
    elevation,  
    round , 
    component:Component='div', 
    classes, 
    children,
    ...rest
} = props;

    const c = {
        [classes[`card_round_${round}`]]: round!==undefined && isNumber(round),
        [classes[`card_elevation_${elevation}`]]: elevation !== undefined && isNumber(round),
    };
    


return <Component className={clsx(classes.card_root, c)} ref={ref} {...rest}>{children}</Component>;

})

export  default withStyles2({styles:styleCard})(Card);