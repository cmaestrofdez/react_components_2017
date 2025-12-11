import  React, { useRef }  from 'react'
import  ReactDOM  from 'react-dom'
import {App} from './App'
// const {ipcRenderer, ipcMain} = require('electron');
import { ipcRenderer,  } from 'electron';

ipcRenderer.on("mi_payload", (event, payload)=>{
    console.log("mi_payload------------------------", payload)
    document.__ADD_PAYLOAD = payload
})



 ReactDOM.render(<App/>,document.getElementById('root'))