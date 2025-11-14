import "./TagList.css";

interface TagListProps {
  tags: string[];
  onTagClick?: (tag: string) => void;
}

const TagList = ({ tags, onTagClick }: TagListProps) => {
  return (
    <div className="tag-list">
      {tags.map((tag, index) => (
        <span
          key={index}
          className={`tag ${onTagClick ? "tag-clickable" : ""}`}
          onClick={() => onTagClick && onTagClick(tag)}
        >
          #{tag}
        </span>
      ))}
    </div>
  );
};

export default TagList;
