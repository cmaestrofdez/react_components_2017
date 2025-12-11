import * as React from 'react';
import setRef from './setRef';


/*
retorna una funcion que escucha los cambios de ref a, y de ref b
cuando cambia uno o ambos la funcion lla a setRef y los transmite 
*/
export default function useForkRef(refA, refB) {
  
  return React.useMemo(() => {
    if (refA == null && refB == null) {
      return null;
    }
    return (refValue) => {
      setRef(refA, refValue);
      setRef(refB, refValue);
    };
  }, [refA, refB]);
}