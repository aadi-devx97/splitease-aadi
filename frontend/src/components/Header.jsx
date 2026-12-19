import '../styles/Header.css'

function Header({ groupName = 'Split expenses' }) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark">S</span>
        <span className="brand-name">spliteasy</span>
      </div>

      <div className="header-label">
        <span className="status-dot"></span>
        {groupName}
      </div>
    </header>
  )
}

export default Header