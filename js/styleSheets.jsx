
// import  React, { useRef ,useEffect}  from 'react'
// import  ReactDOM  from 'react-dom'

// import  { create } from 'jss'
// import preset from 'jss-preset-default'

// import functions from 'jss-plugin-rule-value-function';
// import global from 'jss-plugin-global';
// import nested from 'jss-plugin-nested';

// import camelCase from 'jss-plugin-camel-case';
// import cache from 'jss-plugin-cache';
// import defaultUnit from 'jss-plugin-default-unit';
// import vendorPrefixer from 'jss-plugin-vendor-prefixer';
// import propsSort from 'jss-plugin-props-sort';

// import clxs  from 'clsx';


// import {selectTheme} from './themes'










// function generateId(){
//     return (rule, sheet)=>{
        
//         let id = '' ;
//         let prefix = '' ;
//         if(sheet){
//             if(sheet.options.classNamePrefix){
//                 prefix =  sheet.options.classNamePrefix;
//             }
//             if(sheet.options.jss.id){
//                 id  =  sheet.options.jss.id;
//             }
            
//         }
        

//         return  rule.key + `${prefix}`+`-`+`${id}`;

//     }

// }
// function flatArray(clxs){
//      return clxs.reduce((acc, obj) => Object.keys(obj).map(v=>obj[v]), []);
// }

// function initJss(){
//     return {plugins:[
//         // functions(), 
//         // cache(),
//         global(), nested(), camelCase(), defaultUnit(), vendorPrefixer(), propsSort()]}

// }
// const   jss =  create({plugins:initJss().plugins, createGenerateId:generateId});
// const  sheetMap = []
// const  sheetMapNameCached =new WeakMap() // {}
// let  globalSheetMapCount = 0;

// function findSheetMapByName(thisname){
//     return sheetMap.find((ss)=>{return ss.name===thisname})
// }
// function getGatherClassesByStyleSheets(styleSheet){
     
//      let  clxsOb = {}
     
//      sheetMap.forEach(({clxs,ssid})=>{if(styleSheet.ssid === ssid) { clxsOb = clxs; }  
//         })
        
//      return clxsOb;
// }





// const cacheobj = {keyname:"cached_global"}
// function CachedMain(obj, ob){
//     console.log(sheetMapNameCached)
//     if(!sheetMapNameCached.has(obj)){
//         const res = ob;
//         sheetMapNameCached.set(obj, res)
        
//     }
//     return  sheetMapNameCached.get(obj);
// }


// function createStyleSheet(name, theme, fnStyle){
//     console.log(name, theme, fnStyle)
//     const createRules =()=>theme!==undefined ? fnStyle(theme) : fnStyle;
//     return {name, ssid:globalSheetMapCount++, createRules}
// }
// function render (styleSheet , styleSheetObj, clxNamePrefixNew){

//     if(!sheetMapNameCached.has(cacheobj.keyname+"_"+clxNamePrefixNew+"_"+`${styleSheetObj.ssid}`)){
//         const  { classes }=  styleSheet.attach();
        
//         sheetMap.push({name , ssid:styleSheetObj.ssid,  clxs:classes,  styleSheet, clxNamePrefixNew});
//     }
    
// }
//  function addStylesSheet ( clxNamePrefix , styleSheetObj){

    

//     const clxNamePrefixNew = clxNamePrefix +  styleSheetObj.ssid;
//      const isOk = typeof window==='object' &&  typeof document==='object' ;
//      if(isOk){
        
//         const head =document.head;
//         head.insertBefore(document.createComment("data:jss::template::id"+styleSheetObj.ssid), head.firstChild)
//         const ruleWithTheme = styleSheetObj.createRules();
      
//         const {name} = styleSheetObj;
        
//         const styleSheet = jss.createStyleSheet({
//             ...ruleWithTheme
            
//         }, { classNamePrefix:clxNamePrefixNew,  insertionPoint:  head.firstChild, meta:"ss"});
        
//         render(styleSheet, styleSheetObj, clxNamePrefixNew);
        
//         return styleSheetObj;
//      }
     
     
     
     
     
//  }
 
// const style_1 = (theme)=>{
//     return{mibt:{color:"blue"}}
// }
// // const styleshet = createStyleSheet('mi_sheet_1' , theme, style_1)

// // const s= addStylesSheet("theprefix", styleshet)



// const style_2 = (theme)=>{
//     return{
//         root: {
//             background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
//             border: 0,
//             borderRadius: 3,
//             // boxShadow: theme.shadows(5),
//             color: 'white',
//             height: "48px",
//             padding: '30px 30px',
//             // ...theme.typography.variants.button,
            
//             '&:hover': {
//                 background: 'blue'
//               },

//         },
//         mibtc:{color:theme.colors.b00}}
// }
// // const styleshet2 = createStyleSheet('mi_sheet_2' , theme, style_2)
// // const s2 = addStylesSheet("--conclassnameprefix--", styleshet2)





// function useSynchronousEffect(func, values) {
//     const key = React.useRef([]);
//     let output;

//     // Store "generation" key. Just returns a new object every time
//     const currentKey = React.useMemo(() => ({}), values); // eslint-disable-line react-hooks/exhaustive-deps

//     // "the first render", or "memo dropped the value"
//     if (key.current !== currentKey) {
//         key.current = currentKey;
//         output = func();
//     }

//     React.useEffect(
//         () => () => {
//             if (output) {
//                 output();
//             }
//         },
//         [currentKey], // eslint-disable-line react-hooks/exhaustive-deps
//     );
// }




// const makeStyles  = (style)=>{
//     const useStyle = ({cacheEnabled,...other})=>{
        
        
//         const ref =  useRef({});
//         useSynchronousEffect(()=>{
//             let  styleshet2
//             let s2;
            
//             if(cacheEnabled){
//                 const keys =  style()
//                 styleshet2 = CachedMain(cacheobj, ()=>{ 
//                     const  r =   createStyleSheet('mi_makeStyles_2' , selectTheme,style )
//                     s2 = addStylesSheet("--makeStyles--", r);
                    
//                     ref.current = s2;  
//                     return r;
//                 })
                
                
//             }else{
//                 styleshet2 = createStyleSheet('mi_makeStyles_2' , selectTheme, style )
//                 s2 = addStylesSheet("--makeStyles--", styleshet2)
//                 ref.current = s2;
                
//             }
            
//             // styleshet2 = createStyleSheet('mi_makeStyles_2' , theme,style )
        
            
            
            
//         },[style])
//         // flat the array
        

//         let clxs = getGatherClassesByStyleSheets(ref.current);
        
//         return  clxs ; 
//     }
//     return useStyle;
// }











// const withStyles = (props)=>(Component)=>{
//     const { style , cacheEnabled } =  props;
//     let clss ;
    
//     const userStyle = makeStyles(style);

//     clss =  cacheEnabled ? userStyle({cacheEnabled}) : userStyle({});
    
//      return React.forwardRef(function WithStyles(props, ref){
//         return <Component classes={clss} {...props}  />
//     })
    
// }
// export{
//  withStyles    
// }