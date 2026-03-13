import HeroSection from '../components/HeroSection'

const timelineEntries = [
  {
    date: 'Month 1',
    title: 'The Beginning',
    content: 'First noticed red, scaly patches on my elbows and knees. Initially dismissed them as dry skin, but they persisted and spread. Decided to see a dermatologist.',
    category: 'Diagnosis',
  },
  {
    date: 'Month 2',
    title: 'Getting a Diagnosis',
    content: 'Diagnosed with plaque psoriasis. Started with topical corticosteroids and moisturizing routines. Learned about the autoimmune nature of the condition.',
    category: 'Treatment',
  },
  {
    date: 'Month 3-4',
    title: 'Exploring Triggers',
    content: 'Began tracking potential triggers: stress, certain foods, weather changes, and alcohol. Started an elimination diet to identify food sensitivities.',
    category: 'Lifestyle',
  },
  {
    date: 'Month 5-6',
    title: 'Dietary Changes',
    content: 'Reduced processed foods, gluten, and dairy. Increased anti-inflammatory foods like turmeric, omega-3 rich fish, and leafy greens. Noticed gradual improvement.',
    category: 'Diet',
  },
  {
    date: 'Month 7-8',
    title: 'Adding Phototherapy',
    content: 'Started narrowband UVB phototherapy sessions twice a week. Combined with continued topical treatment and dietary changes, saw significant clearing.',
    category: 'Treatment',
  },
  {
    date: 'Month 9-12',
    title: 'Maintenance & Progress',
    content: 'Developed a sustainable routine combining medication, diet, stress management (meditation and exercise), and regular dermatologist visits. Skin is approximately 80% clearer.',
    category: 'Progress',
  },
]

const categoryColors = {
  Diagnosis: '#0891b2',
  Treatment: '#059669',
  Lifestyle: '#7c3aed',
  Diet: '#d97706',
  Progress: '#2563eb',
}

function Journey() {
  return (
    <div className="page journey-page">
      <HeroSection
        title="My Healing Journey"
        subtitle="A personal timeline of living with and managing psoriasis. Every journey is unique — this is mine."
      />

      <section className="section">
        <div className="container">
          <div className="timeline">
            {timelineEntries.map((entry, index) => (
              <div key={index} className="timeline-entry">
                <div className="timeline-marker">
                  <div
                    className="timeline-dot"
                    style={{ backgroundColor: categoryColors[entry.category] }}
                  ></div>
                  {index < timelineEntries.length - 1 && <div className="timeline-line"></div>}
                </div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <span className="timeline-date">{entry.date}</span>
                    <span
                      className="timeline-category"
                      style={{ backgroundColor: categoryColors[entry.category] + '20', color: categoryColors[entry.category] }}
                    >
                      {entry.category}
                    </span>
                  </div>
                  <h3>{entry.title}</h3>
                  <p>{entry.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="journey-note">
            <h3>Important Note</h3>
            <p>This journey represents one individual's experience. Psoriasis affects everyone differently, and what works for one person may not work for another. Always work with your healthcare provider to develop a treatment plan that's right for you.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Journey
