import "./Header.css";

interface HeaderProps {
  onAddPost?: () => void;
}

const Header = ({ onAddPost }: HeaderProps) => {
  return (
    <header className="blog-header">
      <div className="header-content">
        <div className="header-top">
          <h1 className="blog-title">Neptuneizme Blog</h1>
          {onAddPost && (
            <button onClick={onAddPost} className="add-post-btn">
              + New Post
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
