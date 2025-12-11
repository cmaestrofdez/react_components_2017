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
import { SvgIcon } from './SvgIcon';
const TestSvgIcon = ()=>{
    return(<>
        <SvgIcon size={"Small"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>
        <SvgIcon size={"Medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>
        <SvgIcon size={"Large"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>
     </>)
}
export {TestSvgIcon}