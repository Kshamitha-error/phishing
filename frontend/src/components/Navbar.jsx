
function Navbar() {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span>/</span>
        <strong>Dashboard</strong>
      </div>

      <div className="topbar-right">
        <span className="topbar-status">
          <span className="online-dot"></span>
          Security workspace
        </span>

        <div className="profile-circle">PG</div>
      </div>
    </header>
  );
}

export default Navbar;
