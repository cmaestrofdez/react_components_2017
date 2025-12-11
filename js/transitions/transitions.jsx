import { isNumber } from "lodash";

export const reflow = (node)=> node.scrollTop;


 const duration_enum = {
    duration_150:150,
    duration_200:200,
    duration_250:250,
    duration_300_standard:300,
    duration_350_complex :350,
    duration_220_entering :220,
    duration_800 :800,
}
const easing_enum = {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
}
const transition = (props=['all'], opts={})=>{
    if(!Array.isArray(props)){
        //no  es array
        return;
    }
    
    const {
        duration=  duration_enum.duration_300_standard, 
        easing = easing_enum.easeIn,
        delay = 0,
    }=opts;
    let delayms;
    if(isNumber(delay)){
        if(!isNaN(delay)){
            delayms = `${delay}ms`
        }
    }
    const a = props.map((prop)=>{
        
        return  `${prop} ${duration}ms ${easing} ${delayms}`   
    }).join();
    return a;
}
export{
 duration_enum, 
 easing_enum,   
    transition
}

