import React  from 'react';
import {themes}  from './../themes';

const selectTheme = themes( "selectTheme");
const ThemeMeContext  = React.createContext(selectTheme);
const ThemeMeContextProvider = ({children})=>{
    return (<ThemeMeContext.Provider value={selectTheme}>
        {children}
    </ThemeMeContext.Provider>)
}
export   {ThemeMeContext, ThemeMeContextProvider} 