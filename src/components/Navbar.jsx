function Navbar({ totalCounters }) {
  return (
    <nav className="navbar">
      <h2>Active Counters: {totalCounters}</h2>
    </nav>
  );
}

export default Navbar;