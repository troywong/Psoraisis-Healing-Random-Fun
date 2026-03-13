import HeroSection from '../components/HeroSection'

const tips = [
  {
    author: 'Sarah M.',
    tip: 'Switching to fragrance-free everything — shampoo, soap, laundry detergent — made a huge difference for me. My skin stopped being so reactive.',
  },
  {
    author: 'James K.',
    tip: 'I started taking cold showers (or at least lukewarm). Hot water was drying out my skin and making flares worse.',
  },
  {
    author: 'Maria L.',
    tip: 'Keeping a daily journal helped me identify my triggers. Turns out stress at work was my biggest one. I started yoga and it really helped.',
  },
  {
    author: 'David R.',
    tip: 'Dead Sea salt baths 2-3 times a week have been incredibly soothing. I soak for about 15 minutes and always moisturize right after.',
  },
  {
    author: 'Priya S.',
    tip: 'Turmeric supplements (with black pepper for absorption) have been part of my routine for a year now. My dermatologist says my inflammation markers have improved.',
  },
]

const faqs = [
  {
    q: 'Is psoriasis contagious?',
    a: 'No. Psoriasis is an autoimmune condition and cannot be spread from person to person through touch or any other form of contact.',
  },
  {
    q: 'Can psoriasis be cured?',
    a: 'Currently there is no cure for psoriasis, but it can be effectively managed. Many people achieve significant clearing with proper treatment. Research continues to advance toward better treatments.',
  },
  {
    q: 'Does diet really affect psoriasis?',
    a: 'Research suggests that diet can play a role in managing psoriasis. Anti-inflammatory diets may help reduce flare-ups for some people. However, dietary triggers vary from person to person.',
  },
  {
    q: 'Should I avoid sunlight?',
    a: 'Moderate sun exposure can actually help psoriasis — natural UV light has therapeutic effects. However, sunburns can trigger flares. Short, controlled exposure is generally recommended, but consult your dermatologist.',
  },
  {
    q: 'Can children get psoriasis?',
    a: 'Yes. Psoriasis can develop at any age, though it most commonly appears between ages 15-35. About 10-15% of cases begin before age 10. Guttate psoriasis is particularly common in children.',
  },
  {
    q: 'Is psoriasis related to psoriatic arthritis?',
    a: 'Yes. Up to 30% of people with psoriasis develop psoriatic arthritis, which causes joint inflammation. Early detection and treatment are important to prevent joint damage.',
  },
]

function Community() {
  return (
    <div className="page community-page">
      <HeroSection
        title="Community & Support"
        subtitle="You're not alone in this journey. Connect, share, and find support from others who understand."
      />

      <section className="section">
        <div className="container">
          <div className="community-section">
            <h2>Tips from the Community</h2>
            <p className="section-intro">Real advice from real people managing psoriasis every day.</p>
            <div className="tips-grid">
              {tips.map((item, index) => (
                <div key={index} className="tip-card">
                  <p className="tip-text">"{item.tip}"</p>
                  <p className="tip-author">— {item.author}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="community-section">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqs.map((item, index) => (
                <details key={index} className="faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="community-section">
            <h2>External Support Resources</h2>
            <div className="resource-grid">
              <div className="resource-card">
                <h4>National Psoriasis Foundation</h4>
                <p>The leading nonprofit for psoriasis and psoriatic arthritis. Offers resources, education, and advocacy.</p>
              </div>
              <div className="resource-card">
                <h4>International Federation of Psoriasis Associations</h4>
                <p>Global organization connecting psoriasis patient associations from around the world.</p>
              </div>
              <div className="resource-card">
                <h4>Reddit r/Psoriasis</h4>
                <p>An active online community where people share experiences, treatment results, and emotional support.</p>
              </div>
              <div className="resource-card">
                <h4>Talk to Your Dermatologist</h4>
                <p>Your healthcare provider is your most important resource. Don't hesitate to ask questions and discuss all available options.</p>
              </div>
            </div>
          </div>

          <div className="community-section cta-section">
            <h2>Share Your Story</h2>
            <p>Everyone's experience with psoriasis is unique. If you'd like to share your journey, tips, or words of encouragement, we'd love to hear from you.</p>
            <p className="contact-info">Reach out via our GitHub repository to contribute your story.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Community
