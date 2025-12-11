
import React, { useEffect, useRef, useState } from 'react'
import { ipcRenderer } from 'electron';

import { ReadQuery, newclient, GetPostQuery  , ButtonLogin, ButtonLogout, GET_TableComp } from './ApolloClientImpl'
import { HashRouter, Switch, Route, Link } from 'react-router-dom'
import { ApolloClient, InMemoryCache, gql, NetworkStatus, makeVar, from } from '@apollo/client'
import { ApolloProvider, useQuery, useLazyQuery, useMutation } from '@apollo/client/react'
import  {withStyles} from './styleSheets'
import  {Grid} from './gridflex'
import  {Typos} from './typos'
import { TransitionWrapper, TransitionWrapper_Test } from './transitions/TransactionWrapper'
import clxs  from 'clsx';
// import { Button } from '@material-ui/core';
// import { Fade } from '@material-ui/core';
// import { 
    //Box, 
//   TestUseTrigger,
//    MainBox,
//    IconButtonTest, 
//     FormEx,
//      FormControl, 
//      FormControlEx, 
//      AppBoxBtin, AppBoxRed, TransitionTest, TestSvgIcon,


//   Box_TestPortal2Impl,
//   Box_TestModal
// } from './Box';

import {mergeStyles} from './styles/mergeStyles'


// import { TestImage, ImgResponsive } from './image/useImage';
// import { FormTestImpl } from './FormTest';
import { createUseStyles, withStyles2  } from './styles/tinyStylesheetManager';

// import Slide from'./transitions/Slider/Slider'
// import {MaterialUiPopper, MaterialUiPopperTest } from './materialui/Popper/Popper'

// import { PopperBase, PopperTEST } from './Popper/Popper';


// import { TestModal } from './Modal/ModalTest'
// import {ListBase} from './List/List'
// import {ListTest} from './List/ListTest'
// import {Toast, TestToast} from './Toast/Toast'
// import {Menu, TestMenu} from './Menu/Menu'
// import {Popover, TestPopover} from './Menu/Popover'
//  import {CollapsibleWrapper_Test} from './transitions/Collapsible/Collapsible'
//  import {BackdropTest} from './Backdrop/BackdropTest'
//  import {CardTest} from './Card/CardTest'
//  import {Zoom, Zoom_Test} from './transitions/Zoom/Zoom'
//  import {SliderTest} from './../Slider/SliderTest'
  // import {AppbarTest} from './Appbar/AppbarTest'
//  import {DrawerSliderTest} from './DrawerSlider/DrawerSliderTest'
// import { DrawerSweapTest } from './DrawerSlider/DrawerSweapTest';
// import {GalleryTest} from  './Gallery/GalleryTest'
import {ButtonTest} from  './ButtonBase/ButtonTest'
// import {LinkTest} from  './Link/LinkTest'
// import {PathListTest} from  './PathList/PathListTest'
// import { CircularProgressionTest } from './CircularProgression/CircularProgressionTest';
// import { LinearProgressionTest } from './LinearProgress/LinearProgressTest';
// import { SkeletonTest } from './Skeleton/SkeletonTest';
import {ThemeMeContext, ThemeMeContextProvider} from './styles/ThemeContext';
import { RippleTest } from './Ripple/RippleTest';



const cartItemsVar = makeVar([]);



const cache = new InMemoryCache({
  typePolicies:{
    Query:{
      fields:{
        cardItems :{
          read(){
            return cartItemsVar()
          }
        }
      }

    },
    Todo:{
      fields:{
        cardItems :{
          read(){
            return cartItemsVar()
          }
        },

        isInCart :{
            read(_, {}){
              // console.log("---------------------------")
              return true;
            }
        }
      }
    }
  }
});

const itms = cartItemsVar([100,111]);
const item2 = cartItemsVar([12, ...itms]);


const client = new ApolloClient({
  uri: 'http://localhost:3333/g',
  cache,
  headers: {
    'Token': 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiMSIsInVzZXJfbmFtZSI6ImNtZiIsInRleHQiOiJlc3RvIGVzIGVsIHNlY3JldG8ifQ.fQnNuARtNwZnWoHKQFa2YuRPf-QD1GbISLIGLMwpECo'
  }

})







///
// client.writeQuery({
//   query: gql`
//     query WriteTodo($id: Int!) {
//       todo(id: $id) {
//         id
//         text
//         completed
//       }
//     }`,
//   data: { // Contains the data to write
//     todo: {
//       __typename: 'Todo',
//       id: 5,
//       text: 'Buy grapes 🍇',
//       completed: false
//     },
//   },
//   variables: {
//     id: 5
//   },

// });



// const READ_TODO = gql`
//   query ReadTodo($id: ID!) {
//     todo(id: $id) {
//       id
//       text
//       completed
//     }
//   }
// `;

// // Fetch the cached to-do item with ID 5
// const { todo } = client.readQuery({  query: READ_TODO,  variables: { // Provide any required variables here
//   id: 5,  },});
//   console.log(todo)
const READ_TODO = gql`
  query ReadTodo {
    todo{
      id
      text
      completed
      isInCart @client
      cardItems @client
    }
  }
`;
client.writeQuery({
  query:  READ_TODO,
    data : {
      todo:[{
        __typename: 'Todo',
               id: 5,
               text: 'Buy grapes 🍇',
               completed: false,
               isInCart:false,
      }]
    }
})


const myNewTodo = {
  id: '6',
  text: 'Start using Apollo Client.',
  completed: false,
  __typename: 'Todo',
  isInCart:false,
};

const  {todo}  = client.readQuery({  query: READ_TODO });
// console.log(todo)
client.writeQuery({  query: READ_TODO , data : {
  todo:[
    ...todo,
    myNewTodo
  ]
} });

const {todo : todos} =  client.readQuery({  query: READ_TODO });
// console.log(todos[0])





// console.log( cache.identify(todos[1]))
 cache.modify({
   id:cache.identify(todos[1]),
   fields:{
    text(cachedName) {
      //console.log(cachedName)
      return cachedName.toUpperCase();
    },
   }
 })

































const blog1withposts_QUERY = gql`
  query{
    blog1withposts(blog_name:"cmf"){
      user{
        username
      }
      blogs{
        blog_name
      }
    }
  }
`;
const blog1WithPost_QUERY_1 = gql`
  query Blog1withposts($blog_name:String!){
    blog1withposts(blog_name:$blog_name){
      user{
        username
        mail
        permissions
      }

      blogs{
        blog_name
        user_first_name
        user_second_name
        user_mail

      }
    }
  }
`;
const addLike_MUTATION = gql`
  mutation  AddLIKE($postid:ID!,  $id:Int! ){
  addLike(postid:$postid, id:$id){
    isOk,
    err_type ,
    user{
      username,
      mail
    }


  }
}
`;


const MoreBLogEntries = () => {
  const [Blog1withposts, { loading, data, error, networkStatus, ...others }] = useLazyQuery(blog1WithPost_QUERY_1, { variables: { blog_name: "cmf" } })
  //console.log("MoreBLogEntries",  data)
  if (loading) return <p>Loading ...</p>;
  return (<div>
    aqui
    <button onClick={() => { Blog1withposts({ variables: { blog_name: "cmf" } }) }}>more</button>
  </div>)
}

const AppBlogClientQUERY = () => {
  const { loading, error, data, refetch, networkStatus } = useQuery(blog1WithPost_QUERY_1, { onComplete: (e) => { console.log("oncomplete", e) }, variables: { blog_name: "cmf" } });

  //console.log(networkStatus , NetworkStatus.refetch)
  if (networkStatus == NetworkStatus.refetch) return <div>refech</div>
  if (loading) return <p>loading</p>
  if (error) return <p>error</p>

  const { blog1withposts: { user: { mail, permissions, username } } } = data;
  const { blog1withposts: { blogs: { blog_name, user } } } = data;

  //console.log(mail, permissions, blog_name, data);
  return (<div>
    <MoreBLogEntries></MoreBLogEntries>
    <button onClick={() => { refetch() }}>refetch</button>;
  </div>)
}
const AppBlogClientMutation = () => {
   const [ AddLike  , {data,error : mutationError , loading:mutationLoading}  ] = useMutation(addLike_MUTATION);
  const aux = ({addLike:{user:{username}}})=>{
    return(<p>{username}</p>)};
   return(
     <>
     <div>
       {data && aux(data)}
     </div>
     <form id="" onSubmit={(e)=>{
       e.preventDefault();
       AddLike({variables:{postid:1, id:1}})
     }} >
     <button type="submit"  >
       esto es el submit
     </button>


     </form>
    <div>{mutationLoading && <p>mutation loading</p>}</div>
    <div>{mutationError && <p>mutation error</p>}</div>
     </>
   )

}
// https://www.apollographql.com/docs/react/performance/optimistic-ui/
const EntryPointAppProvider = () => {
  const ref  = useRef();
  // console.log(ref)

  const handle = useEffect(()=>{
      // console.log("user Effect " + ref.current.value)
    },
  [ref.current])

  return (
    // <ApolloProvider client={client} >
     <ApolloProvider client={newclient} >
       {/* <ReadQuery/> */}
      {  <GET_TableComp></GET_TableComp>}
       {<ButtonLogin ref={ref}/>}
       {<ButtonLogout/>}
       {<GetPostQuery/>}

      {/* <AppBlogClientQUERY /> */}
      {/* <AppBlogClientMutation/> */}



    </ApolloProvider>
  )

}



// aqui esta appllo cliente tengo que añadir cosas
//  1.perdir blog data
//  2.añadir una manera de subir algun dato de texto con la mutacion...abrir un txt y subirlo a mongo



const selectFile = async () => {
  const r = await ipcRenderer.invoke('mimethod', { mi: "ipcRenderer.invoke" })
  //console.log(r)
}

const Home = () => {
  return (
    <EntryPointAppProvider>

    </EntryPointAppProvider>

    // <button onClick={()=>{
    //   selectFile();

    // }} lang=""><span>asdasd</span> </button>

  )
}
const Stand = () => {
  return (
    "stand"
  )
}

const Stand2 = () => {
  return (
    "stand2"
  )
}



const ComponentDivTest = (props)=>{
  const {classes, ...other} =props;
  const clx = {
    [classes[`root`]]:true
  };

  return <div {...other} className={clxs(clx)} >Component</div>
}
const WrapperComponentDivTest = ()=>{


  const style_fn= (theme)=>{

    return{
        root: {
            background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
            '&:hover': {
                background: 'blue'
              },

        },
        mibtc:{
          // color:theme.colors.b00
        }
          ,
        // ...grid_system_style

    }
  }
   const W  = withStyles({style:style_fn,cacheEnabled:false})(ComponentDivTest)
  return <W/>;
}

// este tio se dedica a meter todo el trabajo de electron entre los compoentes de react... asi que bueno...si el quiere... lo hare asi!

// https://medium.com/folkdevelopers/the-ultimate-guide-to-electron-with-react-8df8d73f4c97





ipcRenderer.send('files:paths', { msn: "adsa" });
ipcRenderer.on('web:content', (e, a) =>{});


// una cosa importante : tengo que saber como funciona los marcadores para que sea resonsie usando el tyle jss
//   es decir (theme)=>{
//       root :{
//         theme.breakpoint.up(xs){
//           background:"blue"
//         },+´..

const TagEx = (props)=>{
  const {classes}=props;
   console.log("TagEx",classes)
  return  <div className={clxs(classes.mipanel, classes.root)}>adsdsa</div>
}
const TagExwStyles = withStyles2(
    {style: (theme)=>{
      return({  
        mipanel:{
          background:"orange"
        },
        
        
        // tengo que mirar lo de la transition a ver si puede ya funcionar con el grid ...
        root : mergeStyles({
          [`${theme.breakpoints.up("xs")}`]:{
            background:"orange"
          },
          [`${theme.breakpoints.up("sm")}`]:{
            background:"black"
          },
          [`${theme.breakpoints.up("med")}`]:{
            background:"greem"
          },
        })
        
        
      })}}
  )(TagEx);
  function MyComponent(props) {
    return (
      <div {...props}>
        Fade
      </div>
    );
  }
  
  function Maina() {
    const [show , setShow ]  = useState(false);
    
    return (
      <>
      {/* <button onClick={()=>setShow(!show)}>SHOW</button>
      <Slide  in={show}>
        
        <div>adsdsaads</div>
      </Slide>
      <br/>
      <TransitionWrapper_Test></TransitionWrapper_Test>*/}
      <br/>
      <br/>
      <br/>
    <PopperTEST/> 
    <br/>
      <br/>
      <br/>
    
    <MaterialUiPopperTest/>
      </>
    );
  }
  


const App = () => (
  <HashRouter>
    {
      <>
      <ThemeMeContextProvider>
        {/* <SkeletonTest/> */}
          {/* { <AppbarTest/> } */}
          {<RippleTest/>}
          {/* {<ButtonTest/>} */}
      </ThemeMeContextProvider>
      
      </>
    }
    
    {/* {<LinearProgressionTest/>} */}
    {/* {<CircularProgressionTest/>} */}


    {/* { 
    <>
    <PathListTest/>
    <LinkTest/>
    </>
    } */}
    
    {/* {<ButtonTest/>} */}
    {/* {<GalleryTest/>} */}
    {/* {<DrawerSweapTest/>} */}
    {/* {<DrawerSliderTest />} */}
    {/* { <AppbarTest/> } */}
    {/* { <SliderTest/> } */}
    {/* {<Zoom_Test/>} */}
    {/* {<CollapsibleWrapper_Test/>} */}
    
     {/* {<TestPopover/>}  */}
    {/* {<TestToast/>} */}
    {/* {<ListTest.ListWithIcons/>}
    {<ListTest.ListWithCollapse/>} */}
    {/* {<ListTest.ListSimpleTEST/>} */}
     {/* {<BackdropTest/>} */}
    {/* {<CardTest/>} */}
    {/* {<TestModal/>} */}
    {/* {<Box_TestModal/>} */}
    {/* {<TransitionWrapper_Test/>} */}
    {/* {<Box_TestPortal2Impl/>} */}
    {/* {<TestSvgIcon/>} */}
    {/* <br></br>
    {<IconButtonTest/>}
    <br></br> */}
    {/* <TagExwStyles/> */}
    {/* <Grid container >
      <Grid   xs={12} sm={6}  md={3} style={{background:"red"}}   >
      <TagExwStyles/>
      </Grid>
      <Grid  xs={12} sm={6}  md={9} style={{background:"blue"}}   >
      sss
      </Grid>
     

    </Grid>  */}
    {/* <TagExwStyles/>
    
    
      
    {/* <div > */}
      {/* {<TransitionTest/>} */}
      {/* <FormTestImpl/> */}
      {/* {<AppBoxBtin/>} */}

      {/* {<FormControlEx/>} */}
      {/* {<PortalTest/>} */}

      {/* <MainBox />   */}
      {/* <TestUseTrigger/> */}
      {/* <EventAwayListenerTest/> */}
{/*  
    <Grid container>
        <Grid xs={6} md={6}>
          <Typos  typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
        </Grid>
        <Grid xs={6} md={6}>
          <Typos  typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
        </Grid>

    </Grid>   */}
    {/* </div> */}
    {/*
    <Grid container >
    <Grid  xs={12} md={6}  >

    </Grid>
    <Grid  xs={12} md={6}  >
        <Typos  typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
    </Grid>
    <Grid  xs={12} md={12}  >
        <Typos  typeVariant={"body1"}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
    </Grid>
    </Grid>
    */}

{/*  
 <Grid container >
      <Grid  xs={12} md={6}  >
        <Typos>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>
      </Grid>
      <Grid    xs={12} md={6}  >
       <Typos>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>

      </Grid>
      <Grid    xs={12}  >
       <Typos>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Typos>

      </Grid>

    </Grid>   */}

    {/* <Link to="/stand">stand</Link>
    <Link to="/stand2">stand2</Link> */}
    
    {/* <Route component={Home} path="/" />
    <Switch>
      <Route component={Stand2} path="/stand2" />
      <Route component={Stand} path="/stand" />





    </Switch> */}

  </HashRouter>
);




export {
  App
}