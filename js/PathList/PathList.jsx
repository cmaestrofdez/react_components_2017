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
import { withStyles2 } from '../styles/tinyStylesheetManager';
import clsx from 'clsx';
import useEventCallback from '../useEventCallback';
import {Link } from './../Link/Link'
import {PathListSeparator } from './PathListSeparator'


//  TODO: la fuente de todo el component tiene que cooncrodar en todos los children... de los contrario cam
//  TODO: hay que añadir  la posibilidad del los icones a la derecha
//  TODO: hhay que arregrar el styleShhet no va , no lo cachea, aqui no fucniona en packlistsepartor 

const stylePathList = ()=>{
    return{

        pathlist_ol:{
            diplay:'flex',
            padding:0, 
            margin:0
        },
        pathlist_root:{},
        pathlist_li:{  //  la fuente de todo el component tiene que cooncrodar en todos los children... de los contrario cam
            listStyle:'none',
            fontSize:16,
            lineHeight:1.4, // los sepradores no tienen caen exatamente en la base line de la fuente... lo muevo un poco hacia abajo
            fontFamily:'IBM Plex Sans, sans-serif', fontSize:'16px'
        },
        pathlist_li_sperator_content:{  // cuando l li contiene un seprator dentro hay que aliniarlo en el centro
            listStyle:'none',
            display:'flex', 
            justifyContent:'center',
            alignItems:'center',
            
        },
        
        
    }
}


const PathListBase = React.forwardRef(function PathListBase(props, ref) {
    const { 
        fontProps,
         separator='/',
         classes, 
         className,  
         children, ...rest} = props;
    const nElements =React.Children.count(children)-1; 
    function fn(){
        return<>{separator}</>
    }
    const  renderWithEllipsis = (children) =>{
        const nElements =React.Children.count(children)-1; 
        const torender = React.Children.map(children,(e, index)=>{
            if(index==0){
                return ( <li className={clsx(classes.pathlist_li)}>{e}</li>)    
            }else if(index==nElements){
                return (<><li className={clsx(classes.pathlist_li)}>{separator}</li> <li className={clsx(classes.pathlist_li)}>{e}</li></>)    
            }else{
                return (<>
                    
                    <li className={clsx(classes.pathlist_li)}>{separator}</li> 
                    <li className={clsx(classes.pathlist_li, classes.pathlist_li_sperator_content)}><PathListSeparator/></li> 
                    <li className={clsx(classes.pathlist_li)}>{separator}</li> 
                    <li className={clsx(classes.pathlist_li)}>{e}</li></>)    
                
            }
            
        });
        return torender;
    }
    const renderPlainAllItems=()=>{}


    const torender = React.Children.map(children,(e, index)=>{
        return (<><li className={clsx(classes.pathlist_li)}>{separator}</li> <li className={clsx(classes.pathlist_li)}>{e}</li></>)    
    });
    const torender2 =  renderWithEllipsis(children);
    return (
    <ol className={clsx(classes.pathlist_ol, classes.pathlist_root)} style={{display:"flex",   }}>
        

     {torender2}
    </ol>
    )

});


const  PathList = withStyles2({ styles:stylePathList  })( PathListBase);
export { PathList  }