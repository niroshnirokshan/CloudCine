export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__left">
        <div className="logo">CLOUDCINE</div>
        <a href="#home">Home</a>
        <a href="#tv">TV Shows</a>
        <a href="#movies">Movies</a>
        <a href="#mylist">My List</a>
      </div>

      <div className="navbar__right">
        <input className="search" placeholder="Search" />
        <div className="avatar">U</div>
      </div>
    </nav>
  );
}