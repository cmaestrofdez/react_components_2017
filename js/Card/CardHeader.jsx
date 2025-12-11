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
import {Typos} from './../typos'
import Card from './Card';



// hay que acabar el <Card.Footer ><Card.Footer/>
const styleCardHeader = (theme)=>{
    return {
        cardheader_root:{
            display : 'flex', 
            marginRight:16,
            marginLeft:16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        cardheader_avatar :{
            flex: '0 0 auto',
            marginRight:16,
        },
        cardheader_textcontent :{
            flex: '0 0 auto',
            marginTop:8,
            marginBottom:8,
        },
        cardheader_textellipsed:{
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
        }
    }
}

const CardHeader = React.forwardRef(function Base(props, ref){
    const {
        component:Component='div', 
        primary:primaryText, 
        secondary:secondaryText , 
        avatar ,
        classes,  
        children, 
        ...rest} = props;

    let primarytoRender = primaryText && (<Typos id="primary-render"
        component={"div"}
         typeVariant={"body1"}> {primaryText}</Typos>);
    let secondarytoRender = secondaryText && (<Typos id="secondary-render"

        component={"div"}
        typeVariant={"body1"}> {secondaryText}</Typos>);

    return (<Component  className={clsx(classes.cardheader_root)}   ref={ref} {...rest}>
        <div  id="title-container" className={clsx(classes.cardheader_textcontent)}>
            {primarytoRender}
            {secondarytoRender}
        </div>
        <div  id="action-bton" className={clsx(classes.cardheader_textellipsed)} style={{width:'32px', height:'32px', }}>avatar</div>
    </Component>);
})


export  default withStyles2({styles:styleCardHeader})(CardHeader);