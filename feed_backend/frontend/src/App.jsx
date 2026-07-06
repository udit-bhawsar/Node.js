import React from "react";
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import CreatePost from "./pages/createPost";
import './App.css';
import Posts from "./pages/posts";

const app = ()=>{

  return(
    <>

      <Router>
        <Routes>
          <Route path="/create-post" element={<CreatePost/>} ></Route>
          <Route path="/posts" element={<Posts/>}></Route>
        </Routes>
      </Router>
    
    </>
  )

}

export default app;