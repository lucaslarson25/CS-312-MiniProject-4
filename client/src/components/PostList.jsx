import React from 'react';
import PostEditModal from './PostEditModal';

export default function PostList({ posts, currentUser, onRefresh }) {
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    const response = await fetch(`/posts/${id}`, { method: 'DELETE' });
    if (response.ok) {
      onRefresh();
    } else {
      alert('Failed to delete post');
    }
  };

  if (posts.length === 0) {
    return <p className="text-center mt-5">No posts yet. Be the first to add one!</p>;
  }

  return (
    <div className="row g-4">
      {posts.map((post) => (
        <div className="col-md-6 col-lg-4" key={post.blog_id}>
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">{post.title}</h5>
              <h6 className="card-subtitle mb-2 text-muted">
                By {post.creator_name} — {new Date(post.date_created).toLocaleString()}
              </h6>
              <p className="card-text">{post.body}</p>

              {currentUser && currentUser.id === post.creator_user_id && (
                <div className="mt-2">
                  <button
                    className="btn btn-primary btn-sm me-2"
                    data-bs-toggle="modal"
                    data-bs-target={`#editPostModal-${post.blog_id}`}
                  >
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(post.blog_id)}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          <PostEditModal post={post} onPostUpdated={onRefresh} />
        </div>
      ))}
    </div>
  );
}
