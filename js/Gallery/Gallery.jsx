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
import GalleryBar from './GalleryBar';


const galleryStyles = (theme) => {
    return {
        gallery_gallery_main:{
            display: 'flex',
            flexWrap: 'wrap',
        },
        gallery_gallery_inner:{
            flex: '0 0 100%',
            maxWidth: '100%',
             position:'relative',
             width: '100%',
        },
        gallery_ulist_wrap :{ 
            display: "flex", 
            flexWrap: "wrap", 
            listStyle: 'none', 
            margin: 0, 
            padding: 0 
        
        },
        gallery_list_item :{
            
            height:'216px', 
            background: 'white', 
            overflow:'hidden',
            boxSizing:'border-box',
            flexShrink:0,
            overflowY:'hidden', 
            padding:'3px', // añade espacio entre los elementos
            
        },
        gallery_gallery_div :{
            borderRadius:'2px',
            position: 'relative',
            height: '100%',
            display: 'block',
            boxSizing: 'border-box',
            overflow: 'hidden', /// si hay padding en li este evita que se vea la img
        },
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

// primerto tengo que hacer el html con el css 
//     tengo que completar los siguientes requisistos:
//         1.tengo que hacer que pueda ocupar todo el ancho del view port (como en filmin)
//         2.tengo que hacer que solo ocupe una franja... con en los normal
//         3.tengo  que hacer un 'censo' de las imagenes o grid y sus correspondientes bounding box.
//         4.tengo que hacer la seccion del index primero usando las keys
//     uso el Modal? como en drawer sllider?
// TODO  https://mdbootstrap.com/plugins/react/gallery/ 
// seguir añadiendo estilos, 


const Gallery = React.forwardRef(function Base(props, ref) {
    const {
        classes, 
        height=250,
        gap=4, //padding entre elememntos
        children,  
        cols, // num de divisiones
        space=16, // espacio entre los distintos  gallery_main...
     } = props;
     const childs = React.Children.map(children,(c, index)=>{
        // add old styles and clases,
        const cls =  clsx([classes.gallery_list_item, c.props.className]);
        // calculo el tamaño en porcentaje .
         return React.cloneElement(c, {[`className`]:cls, style:{...c.props.style, width:`${(c.props.cols/cols)*100}%`}})
        
        
    })
    // console.log(childs)


    // TODO: tengo que hacerlo con grid
             //tengo que añadir comportamiento de  slider
             // tengo que añadir el comportamiento de next 
                
    // hay que hacer la historia con titlebars , title , subtitle
    // https://material-ui.com/components/image-list/
    // 
    return (
    
    <div id="gallery_main" className={clsx(classes.gallery_gallery_main)}   style={{width:'700px', maxHeight:'500px'}}   >
        <div id="gallery_inner"  className={clsx(classes.gallery_gallery_inner)} >
             <GalleryBar/> 
            <ul id="ulist_wrap" className={clsx(classes.gallery_ulist_wrap)} >
                {childs}
            </ul>
        </div>
    </div>
    )
})

export default withStyles2({ styles: galleryStyles })(Gallery);