import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'

export default function NotFound({ onMenu }) {
  return (
    <>
      <Header onMenu={onMenu} />
      <section className="container notfound">
        <p className="eyebrow">Error 404</p>
        <h1>Mission failed</h1>
        <p>This location isn't on the map.</p>
        <Link className="btn btn--pink" to="/">Back to the map</Link>
      </section>
    </>
  )
}
