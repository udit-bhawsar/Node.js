import React, { useEffect, useState } from 'react';
import axios from 'axios';


const Posts = () => {

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
            .then((res) => {
                console.log(res.data)
                setPosts(res.data.posts)
            })
    }, [])


    return (

        <>
            <div className='container'>
                <div className='row'>
            <h1>Pasts from World</h1>

            {

                posts.length > 0 ? (

                    posts.map((post) => (

                        <div key={post._id} className="card " style={{ width: "18rem" }}>
                            <img  src={post.postUrl} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="card-text">{post.caption}</p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>))
                ) : (<h1>Nothing is posted</h1>)

            }
            </div>
            </div>

        </>
    )


}

export default Posts;




    // return (
    //     <section classNameName='header-section'>
    //         <h1>Posts from World</h1>
    //         {
    //             posts.length > 0 ? (
    //                 posts.map((post) =>(
    //                     <div key={post._id} classNameName='imageCart' >
    //                         <img src={post.postUrl} classNameName='image'></img>
    //                         <p>{post.caption}</p>
    //                     </div> 
    //                 ))
    //             ):(
    //                 <h3>No posts Available</h3>
    //             )
    //         }
    //     </section>
    // )