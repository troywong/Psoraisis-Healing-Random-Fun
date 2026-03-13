import HeroSection from '../components/HeroSection'
import Card from '../components/Card'

function Home() {
  return (
    <div className="page home-page">
      <HeroSection
        title="Your Path to Clearer Skin Starts Here"
        subtitle="A comprehensive resource combining personal experience, medical research, and community support for people living with psoriasis."
      />

      <section className="section">
        <div className="container">
          <h2 className="section-title">Explore</h2>
          <div className="card-grid">
            <Card
              icon="&#9776;"
              title="My Healing Journey"
              description="Follow a personal timeline of treatments, breakthroughs, and lessons learned while managing psoriasis."
              link="/journey"
            />
            <Card
              icon="&#9881;"
              title="Resources & Information"
              description="Evidence-based information about psoriasis types, triggers, treatments, and lifestyle management."
              link="/resources"
            />
            <Card
              icon="&#9825;"
              title="Community & Support"
              description="Connect with others, share tips, find answers to common questions, and discover support groups."
              link="/community"
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Understanding Psoriasis</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>What is Psoriasis?</h3>
              <p>Psoriasis is a chronic autoimmune condition that causes rapid skin cell buildup, leading to scaling on the skin's surface. It affects approximately 2-3% of the global population.</p>
            </div>
            <div className="info-card">
              <h3>Common Types</h3>
              <p>Plaque psoriasis is the most common form, but other types include guttate, inverse, pustular, and erythrodermic psoriasis, each with distinct characteristics.</p>
            </div>
            <div className="info-card">
              <h3>It's Manageable</h3>
              <p>While there is no cure, psoriasis can be effectively managed through medical treatments, lifestyle changes, stress management, and dietary adjustments.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-section">
          <h2>You Are Not Alone</h2>
          <p>Millions of people worldwide manage psoriasis every day. This site was created to share knowledge, offer hope, and build a supportive community.</p>
        </div>
      </section>
    </div>
  )
}

export default Home
