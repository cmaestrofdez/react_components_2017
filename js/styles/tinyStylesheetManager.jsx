


import React, { useRef, useEffect, useMemo, useContext, useState } from 'react'
import ReactDOM from 'react-dom'
import { create } from 'jss'
import preset from 'jss-preset-default'

import functions from 'jss-plugin-rule-value-function';
import global from 'jss-plugin-global';
import nested from 'jss-plugin-nested';

import camelCase from 'jss-plugin-camel-case';
import cache from 'jss-plugin-cache';
import defaultUnit from 'jss-plugin-default-unit';
import vendorPrefixer from 'jss-plugin-vendor-prefixer';
import propsSort from 'jss-plugin-props-sort';

import clxs from 'clsx';
import { useSynchronousEffect } from './../useSynchronousEffect';
import { isFunction, map } from 'lodash';
import useTheme from './useTheme'
import { ThemeMeContext } from './ThemeContext'

// import {ThemeContext, selectTheme} from './../themes'



// function useTheme(){
//     const theme =  useContext(ThemeContext);
//     return theme;
// }






















// import {selectTheme} from './themes'
const cacheManager = new Map();

function generateId() {
    return (rule, sheet) => {

        let id = '';
        let prefix = '';
        if (sheet) {
            if (sheet.options.classNamePrefix) {
                prefix = sheet.options.classNamePrefix;
            }
            if (sheet.options.jss.id) {
                id = sheet.options.jss.id;
            }

        }


        return rule.key + `${prefix}` + `-` + `${id}`;

    }

}

function initJss() {
    return {
        plugins: [
            // functions(), 
            // cache(),
            global(), nested(), camelCase(), defaultUnit(), vendorPrefixer(), propsSort()]
    }

}
const jss = create({
    plugins: initJss().plugins,
    //    createGenerateId:generateId
});

function createStyles(rules, theme, id) {
    const sheet = cacheManager.get(theme)
   
    if (sheet) {

        // insert rules one by one
        //console.log("hay un HIT");
        rules !== undefined &&
            Object.keys(rules).map((k) => {
                // console.log("ADD_RULES_", k, rules[k])
                
                sheet.addRule(k, rules[k])

                return { rulename: k, content: rules[k] }
            }
            )
            
            if(id==3){                console.log( sheet,theme, rules)  }
        //var rule = sheet.addRule('yyy', { padding: 50 })
        // esto es la key para obtener el el stylesheet
        return { theme, rules };
    }
     
    const head = document.head;
    head.insertBefore(document.createComment("data:jss::template::id"), head.firstChild)

    //      const ruleWithTheme = styleSheetObj.createRules();

//     console.log(sheet, rules, theme)

    const styleSheet = jss.createStyleSheet({
        ...rules

    }, { insertionPoint: head.firstChild, meta: theme });



    styleSheet.attach();

    cacheManager.set(theme, styleSheet)

    return { theme, rules };;// esto es la key para obtener el el stylesheet


}

       // https://futurestud.io/tutorials/remove-all-whitespace-from-a-string-in-javascript
function removeWhiteSpaces(string) {
    return string.replace(/\s+/g, '')
}
function selectRuleForElement(sheet, newRulesCpy) {
    // console.log("---rules creadas para este elemento" , newRulesCpy, sheet.classes, sheet.keyframes)
    // sheet.classes retorna todas las classes en la sheet, pero solo 
    // tengo que buscar aquellas para las que este elemento ha añadido.
    // tengo que filtrar newRulesCpy  y retornar las coincidencias.
    // classes

    //         console.log(styles,newRulesCpy, sheet.classes)
    const selectClasses = {}
    Object.keys(sheet.classes).forEach(function (key) {


        Object.keys(newRulesCpy).forEach(function (keynewRulesCpy) {
            if (key === keynewRulesCpy) {
                // console.log(sheet.classes[key], keynewRulesCpy)
                selectClasses[keynewRulesCpy] = sheet.classes[key];
            }
        }
        )
    }

    );


    // keyframes : es lo mismo que above. pero buscamos keyframes
    // 1. recorro newRulesCpy eleminando el ns @keyframes
    const selectKeyFrames = {}
    Object.keys(newRulesCpy).forEach(function (key) {
        if (key.startsWith('@keyframes')) {
            // quitar @keyframes blabla -> blabla
            const stringRest = key.substr(String('@keyframes').length, String(key).length);
            Object.keys(sheet.keyframes).forEach(function (keyframes) {
                const keyframeRules = removeWhiteSpaces(stringRest);
             //   console.log(`${keyframes}`, `${stringRest}`, keyframes === keyframeRules)
                if (keyframes === keyframeRules) {
                    selectKeyFrames[keyframeRules] = sheet.keyframes[keyframes];

                }
            })

        }

    });
    return { ...selectClasses, ...selectKeyFrames };
}
const createUseStyles = (styles, id) => {

    
    
    const useStyle = () => {
        const ref = useRef(null);
        const thetheme = useTheme();
        
        const [rulesState, setRulesState] = useState(null);

        const themenameKey = thetheme.name === '' ? 'theme_name' : thetheme.name;

        useSynchronousEffect(() => {

            const newstyles = isFunction(styles) ? styles(thetheme) : styles;
            

            const { theme, rules } = createStyles(newstyles, themenameKey,id);
       
            ref.current = theme;
            
            setRulesState(rules)
        }, [styles])



        const sheet = cacheManager.get(ref.current);
        if(rulesState!==null){
            //selecionamos los los nombres de las rules para buscar los rules del compontent que hemos pedido    
            const r = selectRuleForElement(sheet, rulesState);
            return r;
        }
        
        
        




        //* TODO: fucniona bien esto? 
        //1.hay que probar con hovers y demoas
        //2.tb tengo que mirar a ver si funciona con ::after ::before blabla y con querys css `@media (min-width:${dims[dimvalue]}px)`?
        //3.hacer addStyle() para cada componente , yo creo que solo tenemos que hacer const useStyle = createUseStyles(styles);-...pero ...
        //console.log(selectClasses,selectKeyFrames)
        return {}
    };
    return useStyle
}




const withStyles2 = (props) => (Component) => {
    const { styles=()=>{return{}}, ...others } = props;

    let clss;


    const useStyle = createUseStyles(styles);

    return React.forwardRef(function WithStyles(props, ref) {

        clss = useStyle()

        const { ...other } = props;

        //primero el iterador ...other ...despues lo demas wtf
        return <Component  {...other} ref={ref} classes={clss} />
    })

}
export {
    createUseStyles,
    withStyles2,
}