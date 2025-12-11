
// https://ryanfeigenbaum.com/easy-responsive-typography/
// https://fonts.google.com/specimen/DM+Serif+Text#standard-styles
const mergeStyles = (...args)=>{
     
    
    let targetObjAcc = {};
    const merge  = ( o )=>{
        for(var prop in o  ){
            if(o.hasOwnProperty(prop)){
                
                if (Object.prototype.toString.call(o[prop]) === '[object Object]'){
                    
                    const oldObject = targetObjAcc[prop];
                    if(targetObjAcc.hasOwnProperty(prop)){
                        const oldtarget = targetObjAcc[prop];
                        // acumulamos la nueva propiedad...
                        // no hay recursividad, tp rtata el caso en el la prop es la misma
                        targetObjAcc[prop]={
                            ...oldtarget,
                            ...o[prop]
                        }
                    }else{
                        //nueva propiedad 
                        targetObjAcc[prop]={
                            ...o[prop]
                        }
                    }
                   
                    // console.log("[object Object]", prop, o[prop],  targetObjAcc[prop])
                }else {
                    targetObjAcc={
                        ...targetObjAcc,
                        [prop]:    o[prop]
                        
                        
                    }
                   
                }
            }

        }
    }
    args.forEach((e)=>{
        merge(e)
    })
    
    return targetObjAcc;
    
}

export{
    mergeStyles
}

/*
 root:mergeStyles({
        
     
       
        [`${theme.breakpoints.up("xs")}`]:{
            padding:'0px', margin:'0px',
           // backgroundColor:"green",
           boxShadow:theme.shadows(1),
          
        },
        [`${theme.breakpoints.up("sm")}`]:{
            padding:'8px', margin:'8px',
            // backgroundColor:"yellow",
            boxShadow:theme.shadows(5),
            
         },
         [`${theme.breakpoints.up("md")}`]:{
            padding:'16px', margin:'16px',
            
            
         },
         
        },
        
    )
*/