import type { BlogPost as BlogPostType } from "../types";
import BlogPost from "./BlogPost";
import "./BlogList.css";

interface BlogListProps {
  posts: BlogPostType[];
  onAddComment: (postId: number, author: string, content: string) => void;
  onTagClick?: (tag: string) => void;
}

const BlogList = ({ posts, onAddComment, onTagClick }: BlogListProps) => {
  return (
    <div className="blog-list">
      {posts.map((post) => (
        <BlogPost
          key={post.id}
          post={post}
          onAddComment={onAddComment}
          onTagClick={onTagClick}
        />
      ))}
    </div>
  );
};

export default BlogList;
