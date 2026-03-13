import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Psoriasis Healing</h3>
          <p>Your comprehensive resource for understanding, treating, and living well with psoriasis.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/journey">My Journey</Link></li>
            <li><Link to="/resources">Resources</Link></li>
            <li><Link to="/community">Community</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Important</h4>
          <p className="disclaimer">This website is for informational purposes only and does not constitute medical advice. Always consult with a qualified healthcare provider.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Psoriasis Healing. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
