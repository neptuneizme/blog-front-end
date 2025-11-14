import { useState } from "react";
import type { BlogPost as BlogPostType } from "../types";
import CommentSection from "./CommentSection";
import TagList from "./TagList";
import "./BlogPost.css";

interface BlogPostProps {
  post: BlogPostType;
  onAddComment: (postId: number, author: string, content: string) => void;
  onTagClick?: (tag: string) => void;
}

const BlogPost = ({ post, onAddComment, onTagClick }: BlogPostProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <article className="blog-post">
      <div className="blog-post-header">
        <div className="author-info">
          <img
            src={`https://avatar.iran.liara.run/public/${post.id}`}
            alt={post.author || "Anonymous"}
            className="author-avatar"
          />
          <div className="author-details">
            <h3 className="author-name">{post.author || "Anonymous"}</h3>
            <span className="publish-date">{formatDate(post.createdAt)}</span>
          </div>
        </div>
      </div>

      <h2 className="blog-post-title">{post.title}</h2>

      <TagList
        tags={post.tags.map((tag) => tag.name)}
        onTagClick={onTagClick}
      />

      <div className="blog-post-content">
        <p>
          {isExpanded
            ? post.content
            : post.excerpt || post.content.substring(0, 200) + "..."}
        </p>
        {post.content.length > 200 && (
          <button
            className="read-more-btn"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Show Less" : "Read More"}
          </button>
        )}
      </div>

      <div className="blog-post-actions">
        <span className="comment-count">
          💬 {post.comments.length}{" "}
          {post.comments.length === 1 ? "Comment" : "Comments"}
        </span>
      </div>

      <CommentSection
        comments={post.comments}
        onAddComment={(author: string, content: string) =>
          onAddComment(post.id, author, content)
        }
      />
    </article>
  );
};

export default BlogPost;
