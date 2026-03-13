import HeroSection from '../components/HeroSection'

function About() {
  return (
    <div className="page about-page">
      <HeroSection
        title="About This Site"
        subtitle="Why Psoriasis Healing exists and what we hope to accomplish."
      />

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-section">
              <h2>Our Mission</h2>
              <p>Psoriasis Healing was created to be a comprehensive, accessible resource for anyone affected by psoriasis. Our goals are to:</p>
              <ul className="mission-list">
                <li>Provide accurate, evidence-based information about psoriasis and its management</li>
                <li>Share personal healing experiences to offer hope and practical insights</li>
                <li>Build a supportive community where people can connect and share</li>
                <li>Reduce the stigma associated with visible skin conditions</li>
                <li>Empower individuals to take an active role in their treatment journey</li>
              </ul>
            </div>

            <div className="about-section">
              <h2>Why This Site?</h2>
              <p>Living with psoriasis can be isolating. When I was first diagnosed, I spent countless hours searching for reliable information and real-world experiences from others managing the same condition. I wanted to create the resource I wish I had found — one that combines medical knowledge with personal experience and community wisdom.</p>
            </div>

            <div className="about-section">
              <h2>Our Approach</h2>
              <div className="approach-grid">
                <div className="approach-card">
                  <h3>Evidence-Based</h3>
                  <p>Information on this site is informed by current medical research and dermatological guidelines.</p>
                </div>
                <div className="approach-card">
                  <h3>Patient-Centered</h3>
                  <p>We focus on the whole person — physical, emotional, and social aspects of living with psoriasis.</p>
                </div>
                <div className="approach-card">
                  <h3>Open Source</h3>
                  <p>This website is open source and hosted on GitHub. We welcome contributions, corrections, and community input.</p>
                </div>
              </div>
            </div>

            <div className="about-section disclaimer-section">
              <h2>Medical Disclaimer</h2>
              <div className="disclaimer-box">
                <p>The content on Psoriasis Healing is provided for general informational and educational purposes only. It is <strong>not intended as a substitute for professional medical advice, diagnosis, or treatment</strong>.</p>
                <p>Always seek the advice of your dermatologist or other qualified healthcare provider with any questions you may have regarding psoriasis or any medical condition. Never disregard professional medical advice or delay seeking it because of something you have read on this website.</p>
                <p>Individual results may vary. What works for one person may not work for another. Treatment decisions should always be made in consultation with your healthcare team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
