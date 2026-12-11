import { Link } from 'react-router-dom'
export default function SchemeCard({ scheme, saved, onToggle }) {
  return <article className="scheme-card"><div className="card-top"><span className="tag">{scheme.category || 'General'}</span><button className="save" onClick={() => onToggle(scheme._id || scheme.id)} aria-label="Save scheme">{saved ? '♥ Saved' : '♡ Save'}</button></div><h3>{scheme.schemeName || scheme.name}</h3><p>{scheme.description}</p><div className="card-bottom"><span className="muted">Eligibility: {scheme.eligibilitySummary || 'Check scheme details'}</span><Link to={`/schemes/${scheme._id || scheme.id}`}>View details →</Link></div></article>
}
