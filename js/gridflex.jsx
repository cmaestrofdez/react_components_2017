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

import { createUseStyles, withStyles2  } from './styles/tinyStylesheetManager';
import clsx from 'clsx';




{/*
     <Grid container >
<Grid  xs={12} md={6}  >
    
</Grid>
<Grid  xs={12} md={6}  >
    <Typos  typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
</Grid>
<Grid  xs={12} md={12}  >
    <Typos  typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
</Grid>
</Grid> 
*/}


//  const grid_system_style = {};
//    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value) => {
//     value*=2;
//     grid_system_style[`grid_spacening_item_${value}`] = {
//           margin:`${value}px`, 
//     }
    
//     grid_system_style[`grid_spacening_parent_${value}`] = {
//            padding:`${value}px`, 
//     }
//   });

//   [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value) => {
//     const width = `${Math.round((value / 12) * 10e7) / 10e5}%`;
//     grid_system_style[`grid_item_${value}`] = {
//         display: 'flex',
//         flexGrow: '1',
//         flexShrink: '1',
//         maxWidth: `${width}`,
//         boxSizing: 'border-box',
//          // margin:"12px",
//          // border:'1px black inset',


//     }

// })

const alignItemsGenerator = ()=>({
    
     alignItems_center: {
         alignItems: 'center'
     },
    alignItems_flex_start: {
        alignItems: 'flex-start'
    },
    alignItems_flex_end: {
        alignItems: 'flex-end'
    },
    alignItems_baseline: {
        alignItems: 'baseline'
    },
    alignItems_stretch: {
        alignItems: 'stretch'
    },
    
})



const alignContentGenerator = ()=>({

    alignContent_center : {
        
        alignContent: 'center',
    },
    alignContent_space_around : {
         alignContent: 'space-around',
        
        
    },
    alignContent_space_between : {
        
         alignContent: 'space-between',
        
        
    },
    alignContent_space_flex_end : {
        
         alignContent: 'flex-end'
        
        
    },
    alignContent_space_flex_start : {
        alignContent: 'flex-start',
     
        
        
    },
    alignContent_space_flex_start : {
        alignContent: 'stretch',
     
        
        
    },
});


const justifyContentGenerator = ()=>({

        
    
    
    justifyContent_flex_start: {
        justifyContent:"flex-start",
    },
    justifyContent_flex_end: {
        justifyContent:"flex-end",
    },
    justifyContent_flex_space_between: {
        justifyContent:"space-between",

    },
    justifyContent_center: {
        justifyContent:"center",

    },
    justifyContent_space_around: {
        justifyContent:"space-around",
    },
    justifyContent_space_evenly: {
        justifyContent:"space-evenly",

    },
    justifyContent_baseline: {
        justifyContent:"baseline",
    },
});


const flexDirectionGenerator = ()=>({
    flexDirection: {},
    flexDirection_column: {
        flexDirection: "column",
    },
    flexDirection_column_reverse: {
        flexDirection: "column-reverse",
    },
    flexDirection_row: {
        flexDirection: "row",
    },
    flexDirection_row_reverse: {
        flexDirection: 'row-reverse',
    },
    flexDirection_unset: {
        flexDirection: 'unset',
    },
});



















const buildObjects = (func)=>{
    const obj = {}
    Object.keys(func()).forEach((key=>{
        obj[key]=func()[key];
        // console.log(key , alignContainer()[key])
    }))
    return obj
}


const breakpointsStyle = (theme)=>{
    const styleBreakPoints  = {}
    styleBreakPoints['flex_container']= {
        width:' calc(100% - 24px)' ,
        border: 'none',
        display: 'flex',
        padding: '0px',
    }
    styleBreakPoints['flex_item']= {
        display: 'flex',
        flexGrow: '1',
    
        boxSizing: 'border-box',
        flexShrink: '1',

    }

    theme.breakpoints.keys.forEach((key, index)=>{
        styleBreakPoints[theme.breakpoints.up( key)]= {}
        const grid_system_style = styleBreakPoints[theme.breakpoints.up( key)];

        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value) => {
            const width = `${Math.round((value / 12) * 10e7) / 10e5}%`;
            grid_system_style[`grid_item_${key}_${value}`] = {
                // display: 'flex',
                // flexGrow: '1',
                // flexShrink: '1',
                maxWidth: `${width}`,
                width: `${width}`,
          //      backgroundColor: theme.breakpoints.colorDebug[key],
                // boxSizing: 'border-box',
                 // margin:"12px",
                 // border:'1px black inset',
    
    
            }
    
        });
        
        // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value) => {
        //     newStl[`val${value}`]={}
        // });
        
        

    })
    
    return styleBreakPoints;
}

const gridStyle = (theme)=>{
    
    
    const grid_system_style = {};
    
    grid_system_style['grid_container']={
        display: 'flex',
        flexGrow: '1',
        flexShrink: '1',
        
        flexWrap:'wrap'
    }
    grid_system_style['grid_child']={
        display: 'flex',
        flexGrow: '1',
        flexShrink: '1',
    };


    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value) => {
        value*=2;
        grid_system_style[`grid_spacening_item_${value}`] = {
              margin:`${value}px`, 
        }
        
        grid_system_style[`grid_spacening_parent_${value}`] = {
               padding:`${value}px`, 
        }
    });

    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((value) => {
        const width = `${Math.round((value / 12) * 10e7) / 10e5}%`;
        grid_system_style[`grid_item_${value}`] = {
            display: 'flex',
            flexGrow: '1',
            flexShrink: '1',
            maxWidth: `${width}`,
            boxSizing: 'border-box',
             // margin:"12px",
             // border:'1px black inset',


        }

    })
















    return {
        container : {},
        ...grid_system_style,
        ...breakpointsStyle(theme),
        ...buildObjects(alignItemsGenerator),
        ...buildObjects(alignContentGenerator),
        ...buildObjects(justifyContentGenerator),
        ...buildObjects(flexDirectionGenerator),

    }
     
}


const Gridbase = React.forwardRef(function Base(props, ref){
    const {classes, container, ...other} = props;
    const {root} =classes;
    const { children  ,  
        spacing,
        alignItems='stretch', 
        alignContent='stretch', 
        justify='flex-start',
        flexDirection='', 
        xs = false, 
        sm= false, 
        md= false, 
        lg= false, 
        xl= false,
        Component='div',
        ...otherprops
    } = other;
    
    const c = {
        [classes['grid_container']]:container,
        [classes[`flexDirection_${flexDirection}`]]:container && flexDirection,
        [classes[`justifyContent_${String(justify)}`]]:justify!=='flex-start',
        [classes[`alignItems_${alignItems}`]]:container && alignItems,
        [classes[`alignContent_${String(alignContent)}`]]: alignContent!=="stretch",


        [classes['grid_child']]:!container,
        
        [classes[`grid_item_sm_${String(sm)}`]]:!container && sm !== undefined,
        [classes[`grid_item_xs_${String(xs)}`]]:!container && xs !== undefined,
        [classes[`grid_item_md_${String(md)}`]]:!container && md !== undefined,
        [classes[`grid_item_lg_${String(lg)}`]]:!container && lg !== undefined,
        [classes[`grid_item_xl_${String(xl)}`]]:!container && xl !== undefined,
        [classes[`grid_spacening_item_${spacing}`]]:!container && spacing !== undefined,
    };
   
    
    
    
    return <Component className={clsx(c)}  {...otherprops} ref={ref} {...other}>{children}</Component>;
})
const Grid =  withStyles2({styles:gridStyle})(Gridbase);

// React.forwardRef((props, ref )=>{   
//     const G =  withStyles2({style:gridStyle})(Gridbase);
//     return <G ref={ref} {...props}/>
// })


export {Grid}