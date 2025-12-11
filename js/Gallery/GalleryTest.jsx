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
  import  ReactDOM from 'react-dom';
// import { EventAwayListener } from './../EventAwayListener';
// import setRef from '../setRef';
// import useForkRef from '../useForkRef';
// import {BackdropModal} from './BackdropModal';
// import { Transition } from 'react-transition-group';
// import useEventCallback from '../useEventCallback';
import  {withStyles2} from '../styles/tinyStylesheetManager';
import clsx from 'clsx';
import Gallery from './Gallery';
import GalleryListItem from './GalleryListItem';
import  GalleryItemBar from './GalleryItemBar';




const GalleryTest_1= ()=>{

  return (
    <div style={{margin:'0 auto', width:'700px' , maxHeight:'800px', overflowX:'hidden' }}>
  <Gallery cols={4}>
    <GalleryListItem   cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}>
        <GalleryItemBar></GalleryItemBar>
    </GalleryListItem>
    <GalleryListItem  cols={2} imgFullWidth={true} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(74).jpg"} >
      <GalleryItemBar></GalleryItemBar>
    </GalleryListItem>
    <GalleryListItem  cols={1}  src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    <GalleryListItem   cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    <GalleryListItem  cols={2} imgFullWidth={true} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    <GalleryListItem  cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>

    <GalleryListItem  cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    <GalleryListItem  cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    <GalleryListItem  cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    <GalleryListItem  cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
  </Gallery>
  </div>)
}

const GalleryTest_2 = ()=>{

  return (
    <div style={{margin:'0 auto', width:'700px' , maxHeight:'800px', overflowX:'hidden' }}>
  <Gallery cols={8}>
    <GalleryListItem   cols={1} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}>
        <GalleryItemBar></GalleryItemBar>
    </GalleryListItem>
    <GalleryListItem  cols={6} imgFullWidth={true} src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(74).jpg"} >
      <GalleryItemBar></GalleryItemBar>
    </GalleryListItem>
    <GalleryListItem  cols={1}  src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    <GalleryListItem  cols={1}  src={"https://mdbootstrap.com/img/Photos/Horizontal/Nature/4-col/img%20(75).jpg"}/>
    
  </Gallery>
  </div>)
}
const GalleryTest=()=>{
  return <GalleryTest_2/>
}
export { GalleryTest }