import  { useState, useEffect, useRef } from 'react';

const defaultTarget = typeof window !='undefined' ? window :null

/**
 *  hay ejemplos de  uso de ello en AppBarTest
 * @param {*} opts 
 * 
 *  */
export default function useScrollEvent(opts={}){
    const {target = defaultTarget, 
        triggerFuncion =(currentPos, prevPos)=>{
            
            return {pageOffset : currentPos, trigger : currentPos > 40}} // trigger funcion evalua las condiciones... retorna un objecto al esado que sera el que retornara al cliente con el return
    } = opts;
    // usamos el estoado para guardar la posicion de la scroll bar
    const [state, setState] = useState(triggerFuncion(0))
    const storeprev = useRef();
    useEffect(()=>{
        const handleSroll =()=>{
            // console.log("handleSroll",  store.current ),
            const currentPostionY = target.pageYOffset !== undefined ? target.pageYOffset :  target.scrollTop;
            setState(()=>{return triggerFuncion(currentPostionY , storeprev);})
            storeprev.current = currentPostionY ;
        }        
        // llamo 1 vez. necesitamos llamar a la trigger function
        handleSroll();
        target.addEventListener('scroll',handleSroll);
        return ()=>{target.removeEventListener('scroll',handleSroll)}
    }, [target])
    // el esado es lo retorna en la funcion triggerFuncion , dado que retorna el propio estado
    return { state }
    
    

}

    
// TODO:
// tengo que usar esto en el app bar para cambiar el estado y bajar con slider
// la otra cosa  crear un hook para hacer ripper, algo asi como:
    
//         const {RipperSurface } = useRipper(ref)
//         <Card reF={ref}>
//         <RipperSurface />
//         <Card/>
 