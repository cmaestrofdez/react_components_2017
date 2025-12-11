import React  from 'react';
import {ThemeMeContext} from './ThemeContext';
export default function useTheme(){
    
    const theme = React.useContext(ThemeMeContext);
    
    return theme;
}