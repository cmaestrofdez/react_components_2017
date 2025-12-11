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
import {ListBase} from './List'
import {Typos} from './../typos'
    import { from } from '@apollo/client';
import  {SvgIcon} from './../Box';
const  ListWithIcons = ()=>{
        return (
            <div style={{width:"300px", maxWidth:"300px"}}>
                <ListBase.List component={"nav"} padding>
                    <ListBase.ListItem  component="div" gutter>
                        <ListBase.ListIcon  >
                            <SvgIcon  size={"Medium"}>
                            <path d="M13.127 14.56l1.43-1.43 6.44 6.443L19.57 21zm4.293-5.73l2.86-2.86c-3.95-3.95-10.35-3.96-14.3-.02 3.93-1.3 8.31-.25 11.44 2.88zM5.95 5.98c-3.94 3.95-3.93 10.35.02 14.3l2.86-2.86C5.7 14.29 4.65 9.91 5.95 5.98zm.02-.02l-.01.01c-.38 3.01 1.17 6.88 4.3 10.02l5.73-5.73c-3.13-3.13-7.01-4.68-10.02-4.3z"></path>
                            
                                </SvgIcon>
                        </ListBase.ListIcon >
                        <ListBase.ListText>
                            
                            {/* <Typos  typeVariant={"body2"}> Send </Typos> */}
                        </ListBase.ListText>
                    </ListBase.ListItem>
                    <ListBase.ListItem  component="div" gutter>
                        <ListBase.ListIcon >
                            <SvgIcon  size={"Medium"}>
                            <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"></path>
                                </SvgIcon>
                        </ListBase.ListIcon >
                        <ListBase.ListText>
                            
                            {/* <Typos  typeVariant={"body2"}> Send </Typos> */}
                        </ListBase.ListText>
                    </ListBase.ListItem>
                    <ListBase.ListItem  component="div" gutter>
                        <ListBase.ListIcon >
                            <SvgIcon  size={"Medium"}>
                            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"></path>
                                </SvgIcon>
                        </ListBase.ListIcon >
                        <ListBase.ListText>
                            
                            {/* <Typos  typeVariant={"body2"}> Send </Typos> */}
                        </ListBase.ListText>
                    </ListBase.ListItem>
             
                </ListBase.List>
       
        </div>
        );
}
const ListWithCollapse = ()=>{
    return  (
        <>
        <br/>
    <div style={{width:"300px", maxWidth:"300px"}}>
            <ListBase.List component={"nav"} padding>
                <ListBase.ListItem selectionhover component="div" gutter secondaryActionComponent={<SvgIcon size={"Medium"}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path></SvgIcon>} ><ListBase.ListIcon  >
                    <SvgIcon size={"Medium"}><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></SvgIcon>
                    </ListBase.ListIcon >
                    <ListBase.ListText>esto es el texto</ListBase.ListText>
                </ListBase.ListItem>
                <ListBase.ListItem selectionhover component="div" gutter secondaryActionComponent={<SvgIcon size={"Medium"}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path></SvgIcon>} ><ListBase.ListIcon  >
                    <SvgIcon size={"Medium"}><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"></path></SvgIcon>
                    </ListBase.ListIcon >
                    <ListBase.ListText>esto es el texto</ListBase.ListText>
                </ListBase.ListItem>
                <ListBase.ListItem selectionhover component="div" gutter secondaryActionComponent={<SvgIcon size={"Medium"}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path></SvgIcon>} ><ListBase.ListIcon  >
                    <SvgIcon size={"Medium"}><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"></path></SvgIcon>
                    </ListBase.ListIcon >
                    <ListBase.ListText secondary="el secundary">esto es el texto</ListBase.ListText>
                </ListBase.ListItem>
                
            </ListBase.List> 
        </div>
        </>
        );

}
const ListSimpleTEST = ()=>{
    return  (
        <>
        <br/>
        
    <div style={{width:"400px", maxWidth:"400px" , margin:'0 auto', maxHeight:'400px', overflowY:'auto'}}>
        
          
            <div style={{ boxSizing:'border-box',minHeight:'64px', 
            zIndex:1,
            top:0,
            left:0,         //top: 0;
            right:0, 
            position:'sticky', width:'auto',boxShadow:'rgba(0, 0, 0, 0.2) 0px 2px 4px -1px, rgba(0, 0, 0, 0.14) 0px 4px 5px 0px, rgba(0, 0, 0, 0.12) 0px 1px 10px 0px',  background:'#1976d2'}}>AppBar</div>
            <ListBase.List component={"nav"} padding style={{background:'transparent'}}>
                <ListBase.ListHeader>
                    <Typos   style={{}}  typeVariant={'h1'}>Lorem ipsum dolor Lorem ipsum dolor</Typos>
                </ListBase.ListHeader>
                <ListBase.ListItem selectionhover component="div" gutter   style={{display:'flex'}}>
                    <div style={{display : 'flex', width:'42px', height:'42px',margin:'0 1rem 0 0', borderRadius:'50%', minWidth:'42px', textContent:' ', background:'rgba(0,0,0, .06)'}}></div>
                    <Typos  as='div' style={{margin:'.5rem', flexGrow:'1'}} >
                        <Typos  as='div' style={{}}  typeVariant={'body1'}>Lorem ipsum dolor Lorem ipsum dolor</Typos>
                        <Typos  as='div' style={{}} typeVariant={'body2'}>Lorem ipsum dolor Lorem ipsum dolor sit amet consectetur, adipisicing elit. </Typos>
                    </Typos>
                    
                </ListBase.ListItem>

                
                
                <ListBase.ListItem selectionhover component="div" gutter   style={{display:'flex'}}>
                    <div style={{display : 'flex', width:'42px', height:'42px',margin:'0 1rem 0 0', borderRadius:'50%', minWidth:'42px', textContent:' ', background:'rgba(0,0,0, .13)'}}></div>
                    <Typos  as='div' style={{margin:'.5rem', flexGrow:'1'}} >
                        <Typos  as='div' style={{}}  typeVariant={'body1'}>Lorem ipsum dolor Lorem ipsum dolor</Typos>
                        <Typos  as='div' style={{}} typeVariant={'body2'}>Lorem ipsum dolor Lorem ipsum dolor sit amet consectetur, adipisicing elit. </Typos>
                    </Typos>
                    
                </ListBase.ListItem>

                
                <ListBase.ListItem selectionhover component="div" gutter   style={{display:'flex'}}>
                    <div style={{display : 'flex', width:'42px', height:'42px',margin:'0 1rem 0 0', borderRadius:'50%', minWidth:'42px', textContent:' ', background:'rgba(0,0,0, .13)'}}></div>
                    <Typos  as='div' style={{margin:'.5rem', flexGrow:'1'}} >
                        <Typos  as='div' style={{}}  typeVariant={'body1'}>Lorem ipsum dolor Lorem ipsum dolor</Typos>
                        <Typos  as='div' style={{}} typeVariant={'body2'}>Lorem ipsum dolor Lorem ipsum dolor sit amet consectetur, adipisicing elit. </Typos>
                    </Typos>
                    
                </ListBase.ListItem>

                <ListBase.ListItem selectionhover component="div" gutter   style={{display:'flex'}}>
                    <div style={{display : 'flex', width:'42px', height:'42px',margin:'0 1rem 0 0', borderRadius:'50%', minWidth:'42px', textContent:' ', background:'rgba(0,0,0, .13)'}}></div>
                    <Typos  as='div' style={{margin:'.5rem', flexGrow:'1'}} >
                        <Typos  as='div' style={{}}  typeVariant={'body1'}>Lorem ipsum dolor Lorem ipsum dolor</Typos>
                        <Typos  as='div' style={{}} typeVariant={'body2'}>Lorem ipsum dolor Lorem ipsum dolor sit amet consectetur, adipisicing elit. </Typos>
                    </Typos>
                    
                </ListBase.ListItem>
                
                <ListBase.ListItem selectionhover component="div" gutter   style={{display:'flex'}}>
                    <div style={{display : 'flex', width:'42px', height:'42px',margin:'0 1rem 0 0', borderRadius:'50%', minWidth:'42px', textContent:' ', background:'rgba(0,0,0, .13)'}}></div>
                    <Typos  as='div' style={{margin:'.5rem', flexGrow:'1'}} >
                        <Typos  as='div' style={{}}  typeVariant={'body1'}>Lorem ipsum dolor Lorem ipsum dolor</Typos>
                        <Typos  as='div' style={{}} typeVariant={'body2'}>Lorem ipsum dolor Lorem ipsum dolor sit amet consectetur, adipisicing elit. </Typos>
                    </Typos>
                    
                </ListBase.ListItem>
                
            </ListBase.List> 
        
          
        </div>
        </>
        );

}
const ListTest  =  {
    ListWithIcons,
    ListWithCollapse,
    ListSimpleTEST,

}
export{
    ListTest
}