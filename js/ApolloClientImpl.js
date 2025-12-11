import React, { useEffect } from 'react'
import { ipcRenderer } from 'electron';
import { HashRouter, Switch, Route, Link } from 'react-router-dom'
import { ApolloClient, InMemoryCache, gql, NetworkStatus, makeVar, HttpLink, ApolloLink, concat } from '@apollo/client'
import { ApolloProvider, useQuery, useLazyQuery, useMutation, useReactiveVar } from '@apollo/client/react'
import { bindKey } from 'lodash';
import {TableComp } from './Components'
const likeItemsStateVar = makeVar([1])
const stateSelections =  makeVar([{}])


const cache = new InMemoryCache({
    typePolicies:{
        Post :{
            fields:{
                likes:{
                    read(){
                     //    console.log(" likeItemsStateVar ", likeItemsStateVar())
                        return  likeItemsStateVar()
                    }
                }
            }
        }
    }

});

const LOGGIN_QUERY  =  gql`
    query LogginRequest($name : String! ,  $pwd :String! ){
            login(name : $name, pwd : $pwd){
               token 
               tokenjwt

            }
    }
`;


const READ_POST = gql`
    query ReadPosts{
        post{
            _id
            __typename
            txt
            likes @client
        }
    }
`;
cache.writeQuery({
    query: READ_POST,
    data: {
        post: [
            {
                __typename: 'Post',
                _id: 1,
                txt: "bla",
                likes:-1,
            },
            {
                __typename: 'Post',
                _id: 2,
                txt: "bla",
                likes:-1,
                
            },
            {
                __typename: 'Post',
                _id: 3,
                txt: "bla",
                likes:-1,
            }
        ]
    }

})
const data = cache.readQuery(
    { query: READ_POST }
);

// tengo que saber como funciona el networking,,, 

// tengo que meter el jwt para hacerlo bien
// tengo que hacer que funcione el refresh del token

// https://www.apollographql.com/docs/react/networking/advanced-http-networking/
// y despues el ssr para llenarlos datos del blog para un usuario determinado
// es podeeroso esa tecnica
// tengo que copiar supchina en la vesion de movil...es facil

 

//este el que hace la reuest
const httpLinkRequest = new HttpLink({
    uri: 'http://localhost:3333/g',}
    )
    


    
    
    
    
const middleWare = new  ApolloLink((operation, forward)=>{
    operation.setContext(({ headers  })=>({
        headers:{

            ...headers, 
            'token': localStorage.getItem('token') ? localStorage.getItem('token') : 'none',
            'tokenjwt' :  localStorage.getItem('tokenjwt') ? localStorage.getItem('tokenjwt') : undefined,
        }
    }))
   return forward(operation)
})
// aqui se encadenan

const chain = concat(middleWare, httpLinkRequest);
const newclient = new ApolloClient({
    cache, 
    uri: 'http://localhost:3333/g',
     link:chain,
    
})


// const client = new ApolloClient({
//     uri: 'http://localhost:3333/g',
//     cache,
   
  
//   })
  



const QUERY_GET_POST = gql `
query GetBlog($name:String!){

  blog1withposts(blog_name:$name){
    user{
        username
        mail
        permissions
      }
      blogs{
        blog_name
        blogs1_ref{
            _id
            post_name 
            text {
            type 
            
            order
            txt
            }
            
        }
    }

  }
}

`
const AppBar = ()=>{
    return (<div style={{ margin:0, padding:0, background:"blue",  display:"flex", position:"relative" }}>
        
        <div style={{color:"white",margin:'8px',  flexGrow:1,fontFamily:"Inter"}}>UNO</div>
        <div style={{color:"white",margin:'8px',  flexGrow:1, fontFamily:"Inter"}}>DOS</div>
    </div>)
}


const ParagraphTag  = ({txt ,edit,  styleParagrah, })=>{
    const styleEditable = edit ? {'border':'1px solid red'}   : {}
    
    return (
        <div id style={{...styleEditable , ...styleParagrah, padding:".5rem 0"}}>
        <p  style={{...styleParagrah, padding:0, margin:0, fontSize:'16px', fontFamily:"Inter"}}>{txt}</p>
        </div>
    )
}

const HeaderTag  = ({blog_name})=>{
    return <h1  style={{padding:0, margin:0, fontFamily: "Segoe UI"}}>{blog_name}</h1>
}
const PostComponent = React.forwardRef((props, ref)=>{
    const {post_name, text : textarr, _id} = props;
     //console.log(textarr)
    const pcomp = (txt)=>{return<div>p:{txt}</div>}
    const headercomp = (txt)=>{return<div>header:{txt}</div>}
     const torender = textarr.map(((element, key)=>{
         if(post_name==='')return;
         const {type, txt} = element;
         const comptorender = type==='header' ? headercomp(txt) : (type!==''?pcomp(txt):null);
         return (<div   key={key}>
            
             {comptorender}
            </div>)
     }))
     
    return (<div>{_id} {torender}</div>)
    
})

const GetPostQuery = ()=>{
    const styleParagrah = {
        
        textAlign: 'start',

        fontSize:  'calc(16px + 1vw*.18)',
    }
    const {data, error, loading} = useQuery(QUERY_GET_POST,{variables:{name:"cmf"}})
    // console.log("GetPost", data)
    if(!loading){
        let ParagpahArr = []
        
        if(error){
            console.log(error)
            return null;
        }
        const {blog1withposts:{blogs}} = data;
        const {blog1withposts:{user:{permissions}}} = data;
        const ADMIN_PERMI =  permissions[0]==='ADMIN'
        
        
        const {blog_name,blogs1_ref} =blogs[0];
       // console.log(blogs[0], blogs1_ref )
        const renderPost = blogs1_ref.slice(3,8).map((e, key)=>( <PostComponent key={key} {...e}/> ))
        return( <> <AppBar/> {renderPost}</>)

    }
    
    
    const r =  loading ? ("loading"):("data:");
    return r;
    
}



const ReadQuery = () => {
    const { data, error, loading } = useQuery(READ_POST)
    const likeItemsState =  useReactiveVar(likeItemsStateVar);

//     console.log("ReadQuery---", data, likeItemsState)
    const findElement = (tid)=>{
        return likeItemsState.find(e=>e===tid)===undefined ? '':{backgroundColor: 'fucsia'};
    }
    return (<div>
        <React.Fragment>
            {data && data.post.length !== 0 ? data.post.map(({ txt, _id }, id) => {
                const elementFind  = findElement(_id);
                // console.log(elementFind)
                return (

                    <li key={id}>
                        <button style={{...elementFind}}  onClick={() => { likeItemsStateVar([...likeItemsState, _id]) }}>me gusta!</button>
                        <p>{txt}</p>
                    </li>


                )
            }
            ) : undefined}
        </React.Fragment>
    </div>)
}

const ButtonLogin = React.forwardRef((props, ref)=>{
    const [getLogginRequest,  { data , error , loading }] = useLazyQuery(LOGGIN_QUERY, {variables:{name:"cmf", pwd:"cmf"}});
    // console.log("-------------esta este token?---", data)
    if(loading){
        return <span>loading</span>
    }
    if(data){ 
        const {login :{token, tokenjwt} } = data;
        //  console.log("-------------esta este token?---", data)
        //  console.log("-------------esta este token?---", token)
        //  console.log("-------------esta este token?---", tokenjwt)
         localStorage.removeItem("token");
         localStorage.setItem("token", token )
         localStorage.setItem("tokenjwt", tokenjwt )
        
    }
    return (<button  ref={ref} onClick={(e)=>{
        getLogginRequest({name:"cmf", pwd:"cmf"})
    }}><span>Login</span></button>)
})


const LOGOUT_QUERY  =  gql`
    
    query{
 logout
}
            
    
`;
const ButtonLogout = ()=>{
    const [LogoutRequest,  { data , error , loading }] = useLazyQuery(LOGOUT_QUERY);
    if(loading){
        return <span>loading</span>
    }
    if(data){ 
        localStorage.removeItem('tokenjwt') 
         // console.log("-------------esta este token?---", data)
        
        
    }
    return (<button onClick={(e)=>{
        e.preventDefault()
        LogoutRequest()
    }}><span>Logout</span></button>)
}


const GET_TableComp = ()=>{
    return <TableComp/>
}



export {
    newclient,
    ButtonLogin,
    ReadQuery, 
    GetPostQuery,
    ButtonLogout,
    GET_TableComp

}