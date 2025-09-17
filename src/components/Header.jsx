export default function Header() {
  return (
    <header >
      <h1>Exclusive</h1>
      <nav className="flex gap-6">
        <a href="#">Home</a>
        <a href="#">Contact</a>
        <a href="#">About</a>
        <a href="#">Sign Up</a>
      </nav>
      <div>
        <input
          type="text"
          placeholder="Search..."
         
        />
         <button className="btns">Move All To Bag</button>
      </div>
     
    </header>
  );
}
