import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { getSchemes } from './services/api'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import FindSchemes from './pages/FindSchemes'
import SchemeDetails from './pages/SchemeDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SavedSchemes from './pages/SavedSchemes'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  const [schemes, setSchemes] = useState([])
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('savedSchemes') || '[]'))
  useEffect(() => { getSchemes().then(setSchemes).catch(() => setSchemes([])) }, [])
  useEffect(() => localStorage.setItem('savedSchemes', JSON.stringify(saved)), [saved])
  const toggleSaved = id => setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
  const shared = { schemes, saved, toggleSaved }
  return <><Navbar /><main className="container">
    <Routes>
      <Route path="/" element={<Home {...shared} />} />
      <Route path="/find-schemes" element={<FindSchemes {...shared} />} />
      <Route path="/schemes/:id" element={<SchemeDetails {...shared} />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/saved" element={<SavedSchemes {...shared} />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  </main><Footer /></>
}
