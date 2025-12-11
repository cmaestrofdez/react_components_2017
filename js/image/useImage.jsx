
import React, {
    useState,
    useCallback,
    useEffect,
    useReducer,
    useRef,
    useMemo,
    
} from 'react';
import { isArray } from 'lodash';


const imgSrc  = "https://opuszine.us/_assets/reviews/_largeCropped/sacrifice-andrei-tarkovsky.jpg"
const imgGif = "https://64.media.tumblr.com/f6e58beb39b7d23c0320f175f3eb2b04/tumblr_npvqjxim5o1s39hlao3_500.gifv"
const promiseImageFactory = ()=>(src)=>{
    const img = new Image();
    return new Promise(function(resolve, reject){
        img.onload = ()=>{
            resolve(   src  );
        }
        img.onerror = ()=>{
            reject(src);
        }
        img.src = src;
    });
}

const cacheImages = {};
function useImage(listImages){
    const [loading , setLoading] = React.useState(false);
    const [loading1 , setLoading1] = React.useState([]);
    const ref = useRef([])
   
    useEffect(()=>{
        

     },[loading])
    
    if(!cacheImages[listImages]){
        cacheImages[listImages] ={
            pending : true, 
            promise : promiseImageFactory({})(listImages),
            status : 'pending', 
            src:undefined
        };
    }
    cacheImages[listImages].promise.then(url=>{
        cacheImages[listImages].status='resolved';       
        cacheImages[listImages].src = url;       
        
        setLoading(true)
        
        
    })
    if(cacheImages[listImages].status === 'resolved' ){
        // console.log("resolve", cacheImages[listImages].src)
        
        return { src:cacheImages[listImages].src, isLoading:'resolved' }
    }
    if(cacheImages[listImages].status === 'pending' ){
        return {src:undefined,  isLoading:'pending' }
    }
    
    return {isLoading:false, src:undefined}
}


const TestImage = React.forwardRef(function(props, ref){
     // const {isLoading , src} =  useImage(imgGif)
     const {isLoading , src} =  useImage(imgSrc)
     const imgRef =  useRef();
     useEffect(()=>{
        
        if(isLoading==='resolved'){
            console.log("---------",src)
            imgRef.current.src = src;
            //  console.log("isLoading",isLoading1, imgRef.current,imgRef.current.clientHeight, imgRef.current.offsetHeight)    
        }else if(isLoading==='pending'){
            console.log('pending')
        }

        
     }, [isLoading])

     
    return <div style={{width:"500px" }} >
        <img style={{
        display: "block",
        boxSizing: 'border-box',
        verticalAlign: "middle",
        maxWidth: '100%',
        height: 'auto',
        width: '100%',
    }} ref={imgRef} sizes={"(max-width:50em)100vw"} ></img></div>

})
// https://formidable.com/blog/2019/responsive-images/
const ImgResponsive = (props)=>{
    const {mask}=props;
    const [isMounted, setIsMounted] =  useState(false)
    const ref = useRef();
    const styleMask =  {
        background: 'rgba(255,255,255,0.8)',
        position:"absolute", 
        top:0, 
        left:0, 
        width:'100%' ,  
        height:"100%" , 
        display:"flex" , 
        alignContent:"center",
         alignItems:"center" , 
         justifyContent:"center" 
    };

    const contentWithMask = ( 
    <div  style={{position:'relative'}}>
    
    <div id="wrapperMask" style={{...styleMask}}>
        <div style={{background:'white'}}>center</div>
    </div>
<img style={{display:'block', width:'100%', objectFit: 'cover'}} 
 src="https://dummyimage.com/1600" 
 srcSet="https://dummyimage.com/375 375w,
         https://dummyimage.com/600 600w,
         https://dummyimage.com/786 786w,
         https://dummyimage.com/1080 1080w,
         https://dummyimage.com/1600 1600w,
         https://dummyimage.com/2400 2400w"
/></div>);
    const contantWithOutMask = (<div/>);

    const maskContent =  mask!==undefined ||mask===true ? contentWithMask : contantWithOutMask;
   
    return ( 
       maskContent
    )
}


/*
 <Grid container>
        <Grid xs={6} md={6} spacing={2}>
        <ImgResponsive  mask/>
        </Grid>
        <Grid xs={6} md={6}  spacing={2}>
        <ImgResponsive mask />
        </Grid>
      </Grid>
      
      {/* <TestImage/> */


export{
    useImage,
    ImgResponsive,
    TestImage


}