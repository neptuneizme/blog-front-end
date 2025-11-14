import { useState } from "react";
import type { Comment } from "../types";
import "./CommentSection.css";

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (author: string, content: string) => void;
}

const CommentSection = ({ comments, onAddComment }: CommentSectionProps) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState({ author: "", content: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.author.trim() && newComment.content.trim()) {
      onAddComment(newComment.author, newComment.content);
      setNewComment({ author: "", content: "" });
    }
  };

  const formatTimestamp = (dateString: string) => {
    const now = new Date();
    const commentDate = new Date(dateString);
    const diffInSeconds = Math.floor(
      (now.getTime() - commentDate.getTime()) / 1000
    );

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600)
      return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  return (
    <div className="comment-section">
      <button
        className="toggle-comments-btn"
        onClick={() => setShowComments(!showComments)}
      >
        {showComments ? "Hide Comments" : "Show Comments"}
      </button>

      {showComments && (
        <div className="comments-container">
          <form className="comment-form" onSubmit={handleSubmit}>
            <h4>Add a Comment</h4>
            <input
              type="text"
              placeholder="Your name"
              value={newComment.author}
              onChange={(e) =>
                setNewComment({ ...newComment, author: e.target.value })
              }
              className="comment-input"
              required
            />
            <textarea
              placeholder="Write your comment..."
              value={newComment.content}
              onChange={(e) =>
                setNewComment({ ...newComment, content: e.target.value })
              }
              className="comment-textarea"
              rows={3}
              required
            />
            <button type="submit" className="submit-comment-btn">
              Post Comment
            </button>
          </form>

          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="no-comments">
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="comment">
                  <div className="comment-header">
                    <img
                      src={`https://avatar.iran.liara.run/public/${comment.id}`}
                      alt={comment.author}
                      className="comment-avatar"
                    />
                    <div className="comment-meta">
                      <span className="comment-author">{comment.author}</span>
                      <span className="comment-timestamp">
                        {formatTimestamp(comment.createdAt)}
                      </span>
                    </div>
                  </div>
                  <p className="comment-content">{comment.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentSection;
