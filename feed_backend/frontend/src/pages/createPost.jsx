import React, { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';




const CreatePost = () =>{
    const navigate = useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();

        const formData = new FormData(e.target);

        axios.post("http://localhost:3000/create-post",formData)
         .then((res)=>{
            navigate("/posts");
         })
    }

    return (
        <section className='header-section'>
        <h1>Post Something!!</h1>

                <form onSubmit={handleSubmit}>
                    Post: <input type='file' name='image'/> 
                    Caption: <input type='text' name='caption'/>
                    <input type='submit'/>

                </form>

        </section>
    )
}
export default CreatePost;