/* eslint-disable */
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
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';

const styleGalleryListItem = (theme)=>{
    return {
       
        gallery_img :{
            
            
           
            verticalAlign:'middle',
        },
        img_full_width:{
            borderStyle:'none',
            width: '100%',
            transform: 'translateY(-50%)',
            position: 'relative',
            top: '50%',
        },
        img_full_height:{
            height: '100%',
            transform: 'translateX(-50%)',
            position: 'relative',
            left: '50%',
        }

    }
}
const GalleryListItem = React.forwardRef(function Base(props, ref) {
    const {children, component:Component='li', classes, imgFullWidth=false , src:srcImg, ...rest} = props;
    const  c = {
        [`${classes.img_full_width}`]:imgFullWidth,
        [`${classes.img_full_height}`]:!imgFullWidth,
    }
    return (
        <Component  {...rest}>
        <div className={clsx(classes.gallery_gallery_div)} >
            <img className={clsx(classes.gallery_img, c)}   src={srcImg} />
            {children}
        </div>
        </Component>
    )

});
export default withStyles2({ styles: styleGalleryListItem })(GalleryListItem);