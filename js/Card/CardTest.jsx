import React, {
    useLayoutEffect,
    useEffect,
    useRef,
    useState,
    useCallback,
    useReducer,
    useContext,
    forwardRef,
} from 'react';

import ReactDOM from 'react-dom';
import Card from './Card'

import { Typos } from './../typos'
import CardMedia from './CardMedia'
import CardHeader from './CardHeader';
import CardBody from './CardBody';
import {Grid} from './../gridflex';
import { CollapsibleWrapper_Test, Collapsible } from './../transitions/Collapsible/Collapsible'

const CardTest = () => {
    const [show, setShow] = useState(false);
    const [collapseActive, setCollapseActive] = useState(false);

    const cards = [1,2,3].map(i => {
        return (
            <Card key={i} round={3} elevation={i} style={{
                padding: '0px',
                margin:'0 16px',
                maxWidth: '275px',
                
            }}>
                <CardHeader
                
                    primary={"primary text"}
                    secondary={"secondary text"}
                ></CardHeader>
                <CardMedia></CardMedia>
                <CardBody>
                <Typos
                      style={{fontSize:'12px', color:'blue'}}
                        component={"div"}
                        typeVariant={"body1"}> Lorem ipsum dolor sit amet</Typos>
                    <Typos
                        component={"div"}
                        typeVariant={"body2"}> Lorem ipsum dolor sit amet, consectetur adipisicing elit. nulla veniam animi alias consectetur repudiandae, eos aliquam tenetur sunt voluptates ad nam.</Typos>
                </CardBody>
                <button style={{padding:'0 0px 0 16px'}} onClick={() => setShow(!show)}>Collapsible</button>
                <Collapsible inProp={show} addEventListener={()=>{setCollapseActive(!collapseActive)}}>
                    <Grid container >
                        <Grid xs={12} md={12}  >
                            <Typos 
                          
                             component={"span"}
                            typeVariant={"body2"}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, harum impedit iure ea aliquam pariatur consequuntur deserunt necessitatibus illo nam esse ex voluptatem distinctio incidunt, quibusdam aut odit placeat nesciunt?</Typos>


                        </Grid>
                    </Grid>
                </Collapsible>
                <span style={{display:"flex", justifyContent:'center', alignItems:'center', width:'100%',height:'5px', background:collapseActive?"#ff44ff":"#0044ff" }}>
                    <span style={{display:"block", width:'100%',height:'2px', margin:"0 0px", background:collapseActive?"#ff44ff":"#0044ff" }} />
                </span>
            </Card>
        )
    })
    // console.log(cards)
    return (
        <div style={{ display: "block",  margin:'0 auto',  display:'flex' }}>
            {cards}
        </div>
    )
}
export {
    CardTest
}