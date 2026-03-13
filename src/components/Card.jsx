import { Link } from 'react-router-dom'

function Card({ title, description, link, icon }) {
  return (
    <Link to={link} className="card">
      <div className="card-icon">{icon}</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
      <span className="card-link">Learn more &rarr;</span>
    </Link>
  )
}

export default Card
