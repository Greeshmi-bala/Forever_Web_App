function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">
        <strong>TotalEnvironment</strong>
        <span>Homes</span>
      </div>

      <ul className="menu">
        <li className="active">Home</li>
        <li>Our Projects</li>
        <li>Awards</li>
        <li>Luxury Homes</li>
        <li>Contact Us</li>
      </ul>

      <div className="call">Call: 99000 78000</div>
    </div>
  );
}

export default Navbar;
