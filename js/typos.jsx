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
import {withStyles} from './styleSheets'

import clsx from 'clsx';
import { reponsiveProp } from './createTypography';
import { isArrayBuffer } from 'lodash';
import {mergeStyles} from './styles/mergeStyles'

import { withStyles2  } from './styles/tinyStylesheetManager';


const TypeVariant  = {
    h1 : 'h1', 
    h2 : 'h2', 
    h3 : 'h3', 
    h4 : 'h4', 
    h5 : 'h5', 
    h6 : 'h6', 
    subtitle1: 'h6',
    subtitle2: 'h6',
    body: 'p',
    body1: 'p',
    body2: 'p',
    paragraph:'p',
    p:'p',
    overline : 'p',
    a:'a'



}


// https://github.com/mui-org/material-ui/blob/9bd4277ecd660ebe2fd4cb08960f58e98ddb6d43/packages/material-ui/src/styles/responsiveFontSizes.js
    // https://github.com/mui-org/material-ui/blob/9bd4277ecd660ebe2fd4cb08960f58e98ddb6d43/packages/material-ui/src/styles/cssUtils.js#L102
const styleTypos = (theme)=>{

   
    
return{
    typo_variant_h1:theme.typography.variants.h1 ,
    typo_variant_h2:theme.typography.variants.h2 ,
    typo_variant_h3:theme.typography.variants.h3 ,
    typo_variant_h4:theme.typography.variants.h4 ,

    typo_variant_subtitle1 :theme.typography.variants.subtitle1,
    typo_variant_subtitle2 :theme.typography.variants.subtitle2,

    typo_variant_body1 :theme.typography.variants.body1,
    typo_variant_body2 :theme.typography.variants.body2,
    typo_variant_overline :theme.typography.variants.overline,

    typo_align_left:{
        textAlign:"left"
    },
    typo_align_right:{
        textAlign:"right"  
    },
    typo_align_center:{
        textAlign:"center"  
    },
     // typo_variant_h1 :theme.typography.variants.h1,
        // typo_variant_h2 :theme.typography.variants.h2,
        // typo_variant_h3 :theme.typography.variants.h3,
        // typo_variant_h4 :theme.typography.variants.h4,
        // typo_variant_h5 :theme.typography.variants.h5,
        // typo_variant_h6 :theme.typography.variants.h6,
        // typo_variant_subtitle1 :theme.typography.variants.subtitle1,
        // typo_variant_subtitle2 :theme.typography.variants.subtitle2,
     
        typo_root:mergeStyles({
        
            ...theme.typography.variants.body2,
       
        
        [`${theme.breakpoints.up("xs")}`]:{
            //7 padding:'0px', margin:'0px',
           // backgroundColor:"green",
           // boxShadow:theme.shadows(1),
          
        },
        [`${theme.breakpoints.up("sm")}`]:{
            // padding:'8px', margin:'8px',
            // backgroundColor:"yellow",
            // boxShadow:theme.shadows(5),
            
         },
         [`${theme.breakpoints.up("md")}`]:{
            // padding:'16px', margin:'16px',
            
            
         },
         
        },
        
    )
}
};
const TyposBase = (props)=>{
    const {
        children , 
        typeVariant = 'p',
        color='inherit',
        align='inhitial',
        classes, 
        className, 
        as='p',
        ...others
        } = props;
        let Component ;
        if(as){
            Component=as;
        }else{
            Component = TypeVariant[typeVariant];
        }
         

        
// [classes[`typo_variant_${typeVariant}`]]:typeVariant!=='p',
        const c = {
            
            [classes[`typo_align_${String(align)}`]]:align!=='inhitial',
            [classes[`typo_variant_${typeVariant}`]]: typeVariant!=='p',
            
        }
      
        
        
    return <Component className={clsx(classes.typo_root, c, className)} {...others}>{children}</Component>
}

const Typos = withStyles2({styles:styleTypos })(TyposBase);
export{
    Typos
}