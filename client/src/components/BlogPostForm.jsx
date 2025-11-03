import React, { useState } from 'react';
import { Modal } from 'bootstrap';

export default function BlogPostForm({ onPostCreated }) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, text }),
    });

    if (response.ok) {
      setTitle('');
      setText('');
      onPostCreated();
      document.querySelector('#createPostModal .btn-close')?.click();
      //window.location.reload(); // Soley for hiding the form modal (I've tried everything else)
    } else {
      alert('Error creating post');
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body text-center">
        <h2 className="card-title mb-3">Mini Blog Spot!</h2>
        <h5 className="card-subtitle mb-4 text-muted">Start a new conversation!</h5>
        <button
          className="btn btn-primary btn-lg"
          data-bs-toggle="modal"
          data-bs-target="#createPostModal"
        >
          Create New Post
        </button>
      </div>

      <div
        className="modal fade"
        id="createPostModal"
        tabIndex="-1"
        aria-labelledby="createPostModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="createPostModalLabel">Create a New Post</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="text" className="form-label">Post Content</label>
                  <textarea
                    className="form-control"
                    id="text"
                    rows="4"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Post</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
