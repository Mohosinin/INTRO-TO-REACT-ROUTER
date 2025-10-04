import React from 'react';
import { useLoaderData } from 'react-router';
import Post from '../Post/Post';

const Posts = () => {
    const Posts =useLoaderData();
    return (
        <div>
            <h3>Total Posts:{Posts.length}</h3>
            <div>
                {
                    Posts.map(post => <Post post={post}></Post>)
                }
            </div>
        </div>
    );
};

export default Posts;