import React, { useState } from 'react';
import { Modal } from 'bootstrap';
import { useNavigate, Link } from 'react-router-dom';

export default function PostEditModal({ post, onPostUpdated }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(post.title);
  const [text, setText] = useState(post.body);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`/posts/edit/${post.blog_id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, text }),
    });

    if (response.ok) {
      onPostUpdated();
      document.querySelector(`#editPostModal-${post.blog_id} .btn-close`)?.click();
    } else {
      alert('Error updating post');
    }
  };

  return (
    <div
      className="modal fade"
      id={`editPostModal-${post.blog_id}`}
      tabIndex="-1"
      aria-labelledby={`editPostModalLabel-${post.blog_id}`}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id={`editPostModalLabel-${post.blog_id}`}>Edit Post</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Post Content</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="submit" className="btn btn-primary">Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
