
import React, { useEffect } from 'react'
// "Date.Day","Date.Full","Date.Month","Date.Year","Show.Name","Show.Theatre","Show.Type","Statistics.Attendance","Statistics.Capacity","Statistics.Gross","Statistics.Gross Potential","Statistics.Performances"
const TableComp = ()=>{
    
    return  (
        <div style={{padding:'0.1rem', margin:0,  border:"1px solid black"}}>
    <table style={{
        textAlign:"center",
        
        width:'100%',
        tableLayout:"fixed",
        borderSpacing: '00px',
        borderCollapse:"separate"}}  className="">
        <thead>
            <tr style={{borderCollapse:"collapse", margin:0, padding:0, background:"#ea6757"}}>
                <th style={{margin:0, padding:0}}>Date.Day</th>
                <th style={{margin:0, padding:0}} >Date.Full</th>
                <th>Date.Month</th>
                {/* <th>Date.Yead</th>
                <th>Show.Name</th>
                <th>Show.Theatre</th>
                <th>Show.Type</th> */}
            </tr>

        </thead>
        <tbody>
            <tr style={{borderCollapse:"collapse", margin:0, padding:0, background:"#ea6757"}}>
                 
                <th style={{border:'1px solid black'}}>1</th>
                <td style={{border:'1px solid black'}}>1</td>
                <td style={{border:'1px solid black'}}>1</td>
            
            
            </tr>   

            <tr style={{borderCollapse:"collapse", margin:0, padding:0, background:"#ea6757"}}>
                 
                 <th>1</th>
                 <td style={{background:"red", textAlign:"start"}} colSpan="2">1</td>
                 
                 </tr>   
        </tbody>
    </table></div>)

}

export {
    TableComp

}