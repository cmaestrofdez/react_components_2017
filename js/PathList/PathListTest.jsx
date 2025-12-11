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
import { Grow } from '../transitions/TransitionBase'
import useEventCallback from '../useEventCallback';


import { withStyles2 } from '../styles/tinyStylesheetManager';
import clsx from 'clsx';
import {Link } from './../Link/Link'
import {Typos} from '../typos'
import {PathList} from './PathList'
import {SvgIcon} from './../SvgIcon/SvgIcon'
const PathListTest= React.forwardRef(function PathListBase(props, ref) {
    const stylesLinks = { margin: '0 6px', padding:'0px 0px' , fontFamily:'IBM Plex Sans, sans-serif', fontSize:'13px', border:'1px solid transparent'}
    const stylesLinks2 = {  backgroundColor:'rgba(0,0,0,.1)', padding:'3px 6px', margin:'0 4px', borderRadius:'3px', fontFamily:'IBM Plex Sans, sans-serif'  }
    return (<>
    <div style={{height:'10px'}} />
    <PathList  aria-label="pathlist" separatora=" '>' ">
    <Link   href={"#"} style={stylesLinks} >Link0</Link>
    <Link   href={"#"}  style={stylesLinks}> Link1</Link>
    <Link  href={"#"}   style={stylesLinks}> Link2</Link>
    </PathList>
    <div style={{height:'10px'}} />
    <PathList  aria-label="pathlist" separatora=" '>' ">
    
    <Link    href={"#"} iconSize={"sm"} icon={<SvgIcon size={"Small"}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></SvgIcon>} style={ stylesLinks2}>Small</Link>
    <Link  href={"#"}  iconSize={"sm"} icon={<SvgIcon size={"Small"}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></SvgIcon>} style={ stylesLinks2} >Small</Link>
    <Link  href={"#"}  iconSize={"sm"} icon={<SvgIcon size={"Small"}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></SvgIcon>} style={ stylesLinks2} >Small</Link>
    </PathList>
    </>)

});


export{
    PathListTest
}


