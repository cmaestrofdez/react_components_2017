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
import { withStyles2 } from './../styles/tinyStylesheetManager';
import {SvgIcon} from './../SvgIcon/SvgIcon'
import clsx from 'clsx';
import { Button } from './Button';
const styleIconButton = ({typography, ...theme})=>{
    return {
        icon_button_svg :{ // el tamaño del boton es medido por el tamño de a fuente del pixel mas este padding:16px
            padding:'5px'
        },
        icon_button_root :{
            borderRadius:'50%',
        },

        icon_button_buttonWrapper:{ // le doy props al button base
            cursor:'pointer', 
            padding:'6px',
            transition:'backgroundColor 400ms ease 0ms',
            '& :hover':{ // este  es el halo ...me fastidia que no se pueda tocar!
                backgroundColor:'rgba(0,255,0,.1)',
                borderRadius:'50%',
                
                
                
            }
        },

    }
}
const SvgTag = ()=><svg style={{
    textAlign:"center",
    fill:'currentcolor',
    cursor:"pointer",
    flexShrink:0, width:'1em', height:'1em', fontSize:'1.5rem', display:'inline-flex'}} viewBox={"0 0 24 24"}> 
    <path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.86-7.01L19.42 4h-.01l-1.1 2-2.76 5H8.53l-.13-.27L6.16 6l-.95-2-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z"></path>
    </svg>

const IconButtonBase = React.forwardRef(function IconButtonBase(props, ref) {
    const {classes,...rest} = props;
    const c = {
        [classes.icon_button_buttonWrapper]:true,
        [classes.icon_button_root]:true,
    }
    return (
        <Button style={{backgroundColor:''}} className={clsx(c)}  {...rest}>
             <SvgIcon  style={{color:'blue'}}  className = {classes.icon_button_svg}size={"medium"}>
                <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"></path>
            </SvgIcon> 

        </Button>
    )
});
const  IconButton = withStyles2({ styles:styleIconButton  })( IconButtonBase);
export { IconButton }