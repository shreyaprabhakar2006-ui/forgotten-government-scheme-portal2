import { Link, NavLink } from 'react-router-dom'
export default function Navbar() {
  return <header className="topbar"><nav className="nav container">
    <Link className="brand" to="/">Scheme<span>Saathi</span></Link>
    <div className="navlinks">
      <NavLink to="/">Home</NavLink><NavLink to="/find-schemes">Find Schemes</NavLink>
      <NavLink to="/saved">Saved</NavLink><NavLink to="/dashboard">Dashboard</NavLink>
    </div>
    <div className="navactions"><Link className="login-link" to="/login">Login</Link><Link className="btn small" to="/register">Register</Link></div>
  </nav></header>
}
