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

const galleryItemBarStyles = (theme) => {
    return {

        galleryItemBar_innerwrapper: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            right: 0,
            // transform: 'translate(-50%, -50%)', 
            // width: '100%', 
            // height: '100%', 
            background: 'rgba(0,0,0,0.8)',
            padding: '6px',


        },
        galleryItemBar_root: {
            display: 'flex',
            height: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            color: "white",
            justifyContent: 'flex-end',

        },
        galleryItemBar_title_root:{
            
            flexGrow: 1
        },
        galleryItemBar_text:{
            display: 'flex',
            width: '100%',
            color: 'white',
            textOverflow:'ellipsis',
            whiteSpace:'nowrap',
            padding:'2px'
            
        },
        galleryItemBar_title:{},
        galleryItemBar_subtitle:{
            color:'orange',
        }
    }
}


const GalleryItemBar = React.forwardRef(function Base(props, ref) {
    const { children, classes, title='', subtitle='',  rest } = props;

    return (
        <div className={clsx(classes.galleryItemBar_innerwrapper)}>
            <div className={clsx(classes.galleryItemBar_root)} >
                <div className={clsx(classes.galleryItemBar_title_root)}  id="title">
                    <div className={clsx(classes.galleryItemBar_text, classes.galleryItemBar_title)} >
                        {title}
                    </div>
                    <div className={clsx(classes.galleryItemBar_text, classes.galleryItemBar_subtitle)} >
                    {subtitle}
                     </div>
                </div>
                <span id="icon">
                    icon
                </span>
            </div>
        </div>

    )
});

export default withStyles2({ styles: galleryItemBarStyles })(GalleryItemBar);