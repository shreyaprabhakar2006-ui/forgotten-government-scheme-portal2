import { Link } from 'react-router-dom'
import SchemeCard from '../components/SchemeCard'
export default function Home({ schemes, saved, toggleSaved }) {
  return <><section className="hero"><div className="hero-copy"><span className="eyebrow">DISCOVER SUPPORT YOU MAY HAVE MISSED</span><h1>Find government schemes that <em>fit your life.</em></h1><p>Explore public welfare programmes by age, occupation, location and other eligibility conditions.</p><Link className="btn" to="/find-schemes">Find schemes for me →</Link><p className="hero-note">Free discovery tool · Check official sources before applying</p></div><div className="hero-art"><div className="art-icon">✦</div><strong>Benefits made easier to discover</strong><span>Search · Compare · Apply through official portals</span></div></section>
  <section className="section"><div className="section-heading"><div><span className="eyebrow">EXPLORE</span><h2>Popular scheme examples</h2></div><Link to="/find-schemes">View all →</Link></div>
  {schemes.length ? <div className="scheme-grid">{schemes.slice(0,3).map(s=><SchemeCard key={s._id || s.id} scheme={s} saved={saved.includes(s._id || s.id)} onToggle={toggleSaved}/>)}</div> : <p className="muted">Connect the backend to load scheme examples.</p>}</section></>
}
