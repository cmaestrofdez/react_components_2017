




// const   defaultFontFamily = "Noto Sans JP"
const   defaultFontFamily = "Roboto"
const   fontWeightLight = 300;
const   fontWeightRegular =400;
const   fontWeightMedium =500;
const   fontWeightSemiBold=600;
const   fontWeightBold = 700;
const   fontWeightUltraBold = 900;



// extract the end part...em, rem...and return it
export function getUnit(input) {
    return String(input).match(/[\d.\-+]*\s*(.*)/)[1] || '';
}




//https://github.com/mui-org/material-ui/blob/9bd4277ecd660ebe2fd4cb08960f58e98ddb6d43/packages/material-ui/src/styles/cssUtils.js#L102
export function reponsiveProp(
    cssProp, 
    min, 
    max, 
    unit='rem',
    breakpoints=[600, 960, 1280]
){
    

    let  out={
        [`${cssProp}`]:`${min}${unit};`
    }
    // https://www.smashingmagazine.com/2016/05/fluid-typography/
    const c = (max - min ) / breakpoints[breakpoints.length-1];
    

    breakpoints.forEach((b)=>{
        const r  = min + c * b;    

        const newr = Math.round(r * 10000) / 10000;
        out[`@media (min-width:${b}px)`]={
           
            [`${cssProp}`]:`calc(${newr}${unit});`
        }
    })
    return out;
}


// type = rem em px
//length = 16px | 1rem | 1em;
// parse float cast online the numeric  part
// convertFontSizeToCSS("16px", "rem", 16)
// noUnitOutput = return number without unit, this unit is supposed it.
function convertFontSizeToCSS(length, dstUnitString, baseFont, noUnitOutput=false){
    const sourceUnit =  getUnit(length);
    const flengthAdim =  parseFloat(length)
    
    //from source unit to pixels
    let flengthPx  = flengthAdim;
    if(sourceUnit!=='px'){
        if(sourceUnit==='em'){
            flengthPx=        flengthAdim * parseFloat(baseFont);
        }else if(sourceUnit==='rem'){
            flengthPx= flengthAdim * parseFloat(baseFont);
        }
    }
    
   
    // from  pixel to destiny unit
    let outputLength  = flengthPx;
    if(dstUnitString!=='px'){
        if(dstUnitString=='em'){
            outputLength=flengthPx /  parseFloat(baseFont);
    
        }else if(dstUnitString=='rem'){
         
            outputLength=flengthPx/parseFloat(baseFont);
            
        }
    }
    
    // console.log( outputLength, flengthPx, parseFloat(baseFont));
  if(noUnitOutput){
    return parseFloat(outputLength.toFixed(5));  
  }
    return parseFloat(outputLength.toFixed(5)) +dstUnitString;
    
}



// letra super cool!
// https://ryanfeigenbaum.com/easy-responsive-typography/
// https://codepen.io/royalfig/pen/rNVWzXm
// https://fonts.google.com/specimen/DM+Serif+Text#standard-styles
// tengo que meter esto pero no sale bien la formula del calc que por laguna razon no me t bine los 
export function reponsiveTypographyFontSize(
    
    _min, 
    _maxa, 
    unit='rem',
    breakpoints=[0,600, 960, 1280]
){
    

    convertFontSizeToCSS()
    const cssProp = 'fontSize';
    const minVW = 600;
    const maxVW = 960;
    const minFontSize = 16;
    const maxFontSize = 18;
    const baseFontSize = 16;
    const max = Math.max(minFontSize, baseFontSize);
    const relativeFontSizeMax=  maxFontSize * max / baseFontSize;
    const minRem =  max  / baseFontSize;
    const maxRem =  relativeFontSizeMax * baseFontSize;
    
    let rem = minRem;
    
    const topix = (i)=>String(i)+'px';
    const tovw = (i)=>String(i)+'vw';
    
    let  difratio = (maxRem - minRem);
    difratio = maxFontSize-minFontSize;
    const diftotal = (maxVW - minVW);
    
    // console.log(rem, minVW, difratio, diftotal)
    
    const r =  `calc(${minFontSize}px + ${difratio}*((100vw - ${minVW}px) / ${diftotal}))`;
    // calc(16px + (351 * ( 100vw - 20px) / 360))
    // console.log("reponsiveTypographyFontSize--",r)
    // calc(10px + (.2*(100vw - 1px)/3))




    let  out={
        [`${cssProp}`]:`${16}${unit};`
    }
    // https://www.smashingmagazine.com/2016/05/fluid-typography/
    // const c = (max - min ) / breakpoints[breakpoints.length-1];
    


    breakpoints.forEach((b)=>{
        // const r  = min + c * b;    

        // const newr = Math.round(r * 10000) / 10000;
        out[`@media (min-width:${b}px)`]={
           
            [`${cssProp}`]:`${r};`
        }
    })
    return  out;
}








const  pxToRem=(size)=>{
    const c = size / 16;
    return `${(size/16)*c}rem`
}
const  createVariants =(fontWeight, fontSize, lineHeight, letterSpacing,  fontSizeMin, fontSizeMax, uppercase)=>{
    const noUnitOutput = true;
    let responsiveSizeObj = undefined;
    if(fontSizeMin !== undefined && fontSizeMax !== undefined){
        const min = convertFontSizeToCSS( fontSizeMin+'rem' ,  "rem" , 16 , noUnitOutput) ; 
        const max = convertFontSizeToCSS( fontSizeMax+'rem' ,  "rem" , 16 , noUnitOutput) ;
        
        
        return {
            fontFamily:defaultFontFamily,      
            fontSize ,
            fontSizepxToRem : 
            pxToRem(fontSize),
            fontWeight,  
            lineHeight,
             letterSpacing,
             ...uppercase, 
             // ...reponsiveProp("fontSize", min, max, 'rem'),
             ...reponsiveTypographyFontSize(min, max, 'rem'),
            }
     }
    
    
        return {
            fontFamily:defaultFontFamily,      
            fontSize, fontSizepxToRem : pxToRem(fontSize),fontWeight,  
            lineHeight,
             letterSpacing,
             ...uppercase, 


            }
}





function createTypography(){
    const variants = {
        h1: createVariants(fontWeightUltraBold , 96, 1.167, -1.5, 96, 98),
        h2:  createVariants(fontWeightUltraBold, 60, 1.2, -0.5),
        h3:  createVariants(fontWeightRegular, 48, 1.167, 0),
        h4:  createVariants(fontWeightRegular, 34, 1.235, 0.25),
        h5:  createVariants(fontWeightRegular, 24, 1.334, 0),
        h6:  createVariants(fontWeightMedium, 20, 1.6, 0.15),
        subtitle1:  createVariants(fontWeightRegular, 16, 1.75, 0.15),
        subtitle2:  createVariants(fontWeightMedium, 14, 1.57, 0.1),
        body1:  createVariants(fontWeightRegular, 16, 1.5, 0.15, 1, 2),
        body2:  createVariants(fontWeightRegular, 14, 1.43, 0.25),
        button:  createVariants(fontWeightMedium, 14, 1.75, 0.4),
        caption:  createVariants(fontWeightRegular, 12, 1.66, 0.4),
        overline:  createVariants(fontWeightRegular,12, 2.66, 1,undefined, undefined,  {textTransform:'uppercase'}),
    }
    return  {
        fontFamily:"Lora",
        fontSize : 16,
        fontWeightLight:300,
        fontWeightMedium:400,
        fontWeightRegular:400,
        fontWeightSemiBold:600,
        fontWeightBold:700,
        pxToRem:pxToRem,
        variants:{
            ...variants

        }
    }

}
export {
    createTypography
}