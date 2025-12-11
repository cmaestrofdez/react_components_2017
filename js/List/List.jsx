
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
    Children,
  } from 'react';
import  ReactDOM from 'react-dom';
import  {withStyles2} from './../styles/tinyStylesheetManager';
import clsx from 'clsx';
import { SvgIcon } from '../Box';
import {Typos} from './../typos'
import { transform } from 'lodash';


const styleList = (theme)=>{
    return {
        list_ul_root:{
            position: 'relative',
            margin: 0,
            padding: 0,
            listStyle: 'none',
            width:'100%',
            background:'rgba(0,0,0,.1)'
        },
        list_ul_padding: {
            paddingTop: 8,
            paddingBottom: 8,

        }
    }
}
const List = React.forwardRef(function Base(props, ref){
    const {
        component :Component='ul',
            padding=false, 
            children, 
            classes, 
            header = undefined,
            ...rest} = props;
    
    const c = {
        [classes['list_ul_padding']]: padding,

    }
    return (<Component {...rest}  ref={ref} className={ clsx(classes.list_ul_root, c)} >
                    {header}
                    {children}
        </Component>)
})


const styleListElement = (theme)=>{
    
    return {
        list_li_root:{
            display: "flex",
            width: '100%',
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'flex-start',
            boxSizing: 'border-box',
            '&:disabled':{
                backgroundColor:'blue',
            },
            
            
            paddingTop:8,
            paddingBottom:8,

        },
        list_li_selectionhover:{
            transition:'background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
            
            '&:hover': {
                backgroundColor: "rgba(0,0,0,.1)",
                // border: '1px inset rgba(0,0,0,.1)',
                border: 'none',
                cursor:'pointer'
                
    
            }

         },
        list_li_alignCenter:{
            alignItems: 'center',
        },
        list_li_gutters:{ // margen drcha izq 
            paddingLeft: 16,
            paddingRight: 16,

        },
        list_li_divider: {
            borderBottom: `1px solid black`,
            backgroundClip: 'padding-box',
        },
        list_li_inset: {
            paddingLeft:72,
        },
        list_li_secondary: { // coloca el btn secundario en la parte derecha a 16px del borde
            display:"flex" , 
            flexShrink:0, 
            position:'absolute' , 
            top:'50%', 
            transform:' translateY(-50%)', 
            right:'16px' ,
            cursor:'pointer',
        }
        
    }
}
const ListItem = React.forwardRef(function Base(props, ref){
    const {
        component :Component='li',
        children,
         classes, 
         alignCenter=false, 
         gutter=false,   
         divider=false, 
         selectionhover=false, 
         inset,
         secondaryActionComponent, // entra un icon span...pero debe entrar un button. se coloca usando // right: 16px;// position: absolute;// transform: translateY(-50%);
         ...rest} = props;
    const c = {
        [classes['list_li_root']]: true,
        [classes['list_li_gutters']]: gutter,
        [classes['list_li_alignCenter']]: alignCenter,
        [classes['list_li_divider']]: divider,
        [classes['list_li_inset']]: inset,
        [classes['list_li_selectionhover']]: selectionhover,
    }
    

    

    const secondary = secondaryActionComponent && (<div id="button_mock" className={clsx(classes['list_li_secondary'])} >{secondaryActionComponent}</div>)
   //  React.Children.toArray(children).map(element=>element.props.name ? console.log(element):console.log())
    return (<Component ref={ref}  {...rest}  className={clsx(c)} >
        { children}
        {secondary}
        </Component>)
})

// https://github.com/mui-org/material-ui/blob/v4.1.0/packages/material-ui/src/List/List.js
//https://github.com/mui-org/material-ui/blob/v4.1.0/packages/material-ui/src/ListItem/ListItem.js


const styleListHeader = (theme)=>{
    return {
        list_header_root:{
            display: "block",
            width: '100%',
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'flex-start',
            boxSizing: 'border-box',
        },
        list_header_gutter: {
            paddingLeft: 16,
            paddingRight: 16,
          },
        list_header_padding:{
            paddingTop:8,
            paddingBottom: 8,

        }
    }
}
const ListHeader = React.forwardRef(function Base(props, ref){
    const {children,
         classes, 
         gutter, 
         padding=false,   
         component:Component= 'li',
         ...rest} = props;
    const c = {
        [classes['list_header_root']]: true,
        [classes['list_header_padding']]: padding,
        [classes['list_header_gutter']]: gutter,
        
    }
    return <Component ref={ref}  {...rest}  className={clsx(c)} >{ children}</Component>
})


const styleListIcon = (theme)=>{
    return {
        listicon_root:{
            display:"inline-flex",  //  centra el svg en altura, queda ailinado al text 
            flexShrink:0,
            paddingRight:'16px', // espacio hasta el texto
            cursor:'pointer',
        }
    }
}
const ListIcon =  React.forwardRef(function Base(props, ref){
    const {children, classes, ...rest} = props;
    
    return (
    <div  className={clsx(classes.listicon_root)} >
                {children}        
    </div>)
     
});
// file:///C:/Users/cmfdez/Desktop/CODE/reacttypescript1/myapp/src/txs/Transitions.jsx
// collapse hay que añadir un wrapper para hacer el efecto .

const styleListText = (theme)=>{
    return {
        listtext_root:{
            display:"flex",
            alignItems:'center'
        }
    }
}
const ListText=  React.forwardRef(function Base(props, ref){
    const {children, classes, primary="esto es el primary", 
      secondary :secondaryText /*='este es el secondary'*/,
     ...rest} = props;
    
    const secondaryTextRender =secondaryText&& <Typos  component="div" typeVariant={"body2"}> {secondaryText} </Typos> 

    return (    <div  className={clsx(classes.listtext_root)} {...rest}>
        <div id="wrapper">
        <Typos  component="div" typeVariant={"body1"}> {primary}</Typos> 
        {secondaryTextRender}
        </div>

    </div>)
     
});








const ListBase =   {
     List : withStyles2({styles : styleList})(List), 
     ListItem:withStyles2({styles : styleListElement})(ListItem), 
     ListHeader :withStyles2({styles : styleListHeader})(ListHeader), 
     ListIcon : withStyles2({styles : styleListIcon})(ListIcon), 
     ListText : withStyles2({styles : styleListText})(ListText), 
}
export{
     ListBase
}