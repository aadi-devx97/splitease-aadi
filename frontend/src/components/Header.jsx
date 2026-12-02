import '../styles/Header.css'

function Header() {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark">S</span>
        <span className="brand-name">spliteasy</span>
      </div>

      <div className="header-label">
        <span className="status-dot"></span>
        Flat Rent
      </div>
    </header>
  )
}

export default Header