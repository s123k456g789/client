import { Link } from 'react-router-dom'

export default function PageHeader() {
  return (
    <header className="site-header">
      <div className="brand">miniBeton</div>
      <nav>
        <Link to="/">בית</Link>
        <Link to="/signin">כניסה</Link>
        <Link to="/signup">הרשמה</Link>
      </nav>
    </header>
  )
}
