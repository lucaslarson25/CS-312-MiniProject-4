import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import BlogPostForm from '../components/BlogPostForm';
import PostList from '../components/PostList';
import { Link } from 'react-router-dom';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const fetchUser = async () => {
    const res = await fetch('/auth/user');
    const data = await res.json();
    setCurrentUser(data.currentUser);
  };

  const fetchPosts = async () => {
    const res = await fetch('/posts/all');
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchUser();
    fetchPosts();
  }, []);

  return (
    <div className="bg-light min-vh-100">
      <Navbar currentUser={currentUser} />

      <div className="container my-5">
        {currentUser ? (
          <>
            <BlogPostForm onPostCreated={fetchPosts} />
            <h1 className="mb-4 text-center">Mini Blog Posts</h1>
            <PostList
              posts={posts}
              currentUser={currentUser}
              onRefresh={fetchPosts}
            />
          </>
        ) : (
          <div className="text-center mt-5">
            <h2>Please <Link to="/login">log in</Link> to create and edit posts.</h2>
          </div>
        )}
      </div>
    </div>
  );
}
