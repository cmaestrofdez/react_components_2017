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
const styleOutlineButton = ({typography, ...theme})=>{
    return {
        outline_root:{
            ...typography.variants.body2,
            border:'1px solid black',
            minWidth:64,
            fontWeight:500,
            textTransform:'uppercase',
            alignItems:'center',
            justifyContent:'center',
            padding:'4px 8px',    
            cursor:'pointer',
        },
        outline_disabled_root:{
            border:'1px solid rgba(0,0,0,.12)',
            color: 'rgba(0,0,0,.26)',
        },
        
        outline_borderRadius_sm:{
            borderRadius:'3px'
        },
        outline_borderRadius_md:{
                borderRadius:'4px'
        },
        outline_borderRadius_lg:{
            borderRadius:'6px'
        },
        outline_size_sm:{
            fontSize:`${typography.pxToRem(13)}`,
            padding:'4px 5px',
            
       },
       outline_size_md:{
            fontSize:`${typography.pxToRem(14)}`,
            padding:'8px 12px',
            
       },
       outline_size_lg:{
            fontSize:`${typography.pxToRem(15)}`,
            padding:'12px 20px',
            
       },

    }
}
const OutlineButtonBase = React.forwardRef(function IconButtonBase(props, ref) {
    const {
        size = undefined,
        classes,
        disabled=false,
        borderRadius, //='sm', // md,lg, number
        children, 
        ...rest} = props;
    const c = {
        [classes[`outline_size_${size}`]]:size,
        [classes[`outline_disabled_root`]]:disabled,
        [classes[`outline_borderRadius_${borderRadius}`]]:borderRadius!==undefined?true:false,
    }
    return (
        <Button  className={clsx( classes.outline_root ,c)}  {...rest}>
            {children}
        </Button>
    )
});
const  OutlineButton = withStyles2({ styles:styleOutlineButton  })( OutlineButtonBase);
export { OutlineButton }