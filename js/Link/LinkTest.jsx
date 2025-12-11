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
import { Grow } from './../transitions/TransitionBase'
import useEventCallback from '../useEventCallback';


import { withStyles2 } from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import {Link } from './Link'
import {Typos} from './../typos'
import {SvgIcon} from './../SvgIcon/SvgIcon'
/*
https://github.com/WICG/focus-visible/blob/v4.1.5/explainer.md
The status quo, :focus, is quite problematic:

    Many developers disable the default focus ring in their CSS styles, others attempt to style it in concert with their design. The former often seems to be a result of finding the default focus ring both aesthetically unpleasant and confusing to users when applied after a mouse or touch event and introduces accessibility problems. The latter inevitably creates considerably more of the kind of problem that the former was trying to solve.
    Some native elements in some browsers, notably <button> in Chrome, have a "magic" focus style which does not apply unless focus was received via a keyboard interaction.

To deal with this:

    It seems evident that a visual indication of what has focus is only interesting to a user who is using the keyboard to interact with the page. A user using any kind of pointing device would only be interested in what is in focus if they were just about to use the keyboard - otherwise, it is irrelevant and potentially confusing.
    Thus, if we only show the focus ring when relevant, we can avoid user confusion and avoid creating incentives for developers to disable it.
    A mechanism for exposing focus ring styles only when the keyboard is the user's current input modality gives us this opportunity.

*/

const LinkTest = React.forwardRef(function LinkTestBase(props, ref) {
    return (<>
    <div style={{display:"flex",   }}>
    <Link underline={'none'} iconSize={"md"} icon={<SvgIcon size={"Medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>} style={{ fontFamily:'IBM Plex Sans, sans-serif',  fontSize:'1.5em', margin:"2px",  border:'2px solid black'}}>medium</Link>
    <Link underline={'hover'} iconSize={"md"} icon={<SvgIcon size={"Medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>} style={{ fontFamily:'IBM Plex Sans, sans-serif',  fontSize:'1.5em', margin:"2px",  border:'2px solid black'}}>medium</Link>
    <Link underline={'always'} iconSize={"md"} icon={<SvgIcon size={"Medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>} style={{ fontFamily:'IBM Plex Sans, sans-serif',  fontSize:'1.5em', margin:"2px",  border:'2px solid black'}}>medium</Link>
    
    
   
    
    {/* <Link  style={{ marginLeft: '6px', padding:'6px 8px' ,fontFamily:'IBM Plex Sans, sans-serif',fontSize:'16px', border:'2px solid black'}}underline={false}>go Link 1 </Link> */}
    </div>
    <div>
    <Link underline={'none'}  style={{ fontFamily:'IBM Plex Sans, sans-serif', backgroundColor:'#e8f4ff' ,color:'black', fontSize:'16px', padding:"4px", margin:'8px', border:'1px solid #e8f4ff'}}>medium</Link>
    <Link underline={'hover'}  style={{ fontFamily:'IBM Plex Sans, sans-serif', backgroundColor:'#e8f4ff' ,color:'black', fontSize:'16px', padding:"4px", margin:'8px', border:'1px solid #e8f4ff'}}>medium</Link>
    <Link underline={'always'}  style={{ fontFamily:'IBM Plex Sans, sans-serif', backgroundColor:'#e8f4ff' ,color:'black', fontSize:'16px', padding:"4px",  margin:'8px',  border:'1px solid #e8f4ff'}}>medium</Link>
    </div>
    {/* <Link underline={'hover'}  iconSize={"sm"} icon={<SvgIcon size={"Small"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>} style={{  fontFamily:'IBM Plex Sans, sans-serif',fontSize:'1em', margin:"2px", border:'2px solid black'}}>Small</Link>
    <div style={{height:'10px'}}></div>
    <Link iconSize={"lg"} icon={<SvgIcon size={"Large"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>} style={{ fontFamily:'IBM Plex Sans, sans-serif', fontSize:'2em', margin:"2px", border:'2px solid black'}}>go to save Link</Link>
    <div style={{height:'10px'}}></div>
    <Link style={{  fontFamily:'IBM Plex Sans, sans-serif',fontSize:'16px',  border:'2px solid black'}}>go to save Link</Link> */}
    </>)


});


export{
    LinkTest 
}


