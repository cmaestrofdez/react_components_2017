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
import {useImage} from './../image/useImage'


const styleCardMedia = (theme)=>{
    return {
        cardmedia_root:{
            display : 'block', 
            backgroundColor:'cover',
        }
    }
}


const CardMedia = React.forwardRef(function Base(props, ref){
    const {component:Component='div', classes,  children, ...rest} = props;
    


    const {isLoading , src} = useImage(["https://64.media.tumblr.com/f6e58beb39b7d23c0320f175f3eb2b04/tumblr_npvqjxim5o1s39hlao3_500.gifv"]);
    if(!isLoading){
        
    }
    const style = {
        backgroundImage: `url(https://64.media.tumblr.com/f6e58beb39b7d23c0320f175f3eb2b04/tumblr_npvqjxim5o1s39hlao3_500.gifv)`,
        backgroundSize: "100%",
        width: "100%",
        height:'120px',
    }
    return <Component  className={clsx(classes.cardmedia_root)} style={style} ref={ref} {...rest}>{children}</Component>;
})








export  default withStyles2({styles:styleCardMedia})(CardMedia);