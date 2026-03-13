import HeroSection from '../components/HeroSection'

function Resources() {
  return (
    <div className="page resources-page">
      <HeroSection
        title="Resources & Information"
        subtitle="Evidence-based information to help you understand and manage psoriasis."
      />

      <section className="section">
        <div className="container">
          <div className="resource-section">
            <h2>What is Psoriasis?</h2>
            <div className="resource-content">
              <p>Psoriasis is a chronic autoimmune disease that primarily affects the skin. It occurs when the immune system sends faulty signals that speed up the growth cycle of skin cells. There are several types:</p>
              <div className="resource-grid">
                <div className="resource-card">
                  <h4>Plaque Psoriasis</h4>
                  <p>The most common form (80-90% of cases). Appears as raised, red patches covered with silvery-white scales, typically on elbows, knees, scalp, and lower back.</p>
                </div>
                <div className="resource-card">
                  <h4>Guttate Psoriasis</h4>
                  <p>Appears as small, dot-like lesions. Often triggered by strep throat infections. More common in children and young adults.</p>
                </div>
                <div className="resource-card">
                  <h4>Inverse Psoriasis</h4>
                  <p>Appears as bright red, smooth, shiny lesions in body folds such as armpits, groin, and under breasts. Aggravated by friction and sweating.</p>
                </div>
                <div className="resource-card">
                  <h4>Pustular Psoriasis</h4>
                  <p>Characterized by white, pus-filled blisters surrounded by red skin. Can be localized (hands/feet) or widespread.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="resource-section">
            <h2>Common Triggers</h2>
            <div className="triggers-list">
              <div className="trigger-item">
                <span className="trigger-icon">!</span>
                <div>
                  <h4>Stress</h4>
                  <p>One of the most significant triggers. Chronic stress can initiate or worsen flare-ups through immune system activation.</p>
                </div>
              </div>
              <div className="trigger-item">
                <span className="trigger-icon">!</span>
                <div>
                  <h4>Infections</h4>
                  <p>Strep throat and other infections can trigger psoriasis, particularly guttate psoriasis, by activating the immune response.</p>
                </div>
              </div>
              <div className="trigger-item">
                <span className="trigger-icon">!</span>
                <div>
                  <h4>Skin Injury</h4>
                  <p>Known as the Koebner phenomenon — cuts, scrapes, sunburns, or even tattoos can trigger psoriasis at the site of injury.</p>
                </div>
              </div>
              <div className="trigger-item">
                <span className="trigger-icon">!</span>
                <div>
                  <h4>Weather</h4>
                  <p>Cold, dry weather tends to worsen symptoms, while warm, sunny weather often provides relief.</p>
                </div>
              </div>
              <div className="trigger-item">
                <span className="trigger-icon">!</span>
                <div>
                  <h4>Certain Medications</h4>
                  <p>Lithium, beta-blockers, antimalarials, and some NSAIDs may trigger or worsen psoriasis in some individuals.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="resource-section">
            <h2>Treatment Options</h2>
            <div className="treatment-grid">
              <div className="treatment-card">
                <h3>Topical Treatments</h3>
                <ul>
                  <li>Corticosteroids (first-line treatment)</li>
                  <li>Vitamin D analogues (calcipotriol)</li>
                  <li>Coal tar preparations</li>
                  <li>Salicylic acid</li>
                  <li>Moisturizers and emollients</li>
                </ul>
              </div>
              <div className="treatment-card">
                <h3>Phototherapy</h3>
                <ul>
                  <li>Narrowband UVB (most common)</li>
                  <li>Broadband UVB</li>
                  <li>PUVA (psoralen + UVA)</li>
                  <li>Excimer laser</li>
                  <li>Home phototherapy units</li>
                </ul>
              </div>
              <div className="treatment-card">
                <h3>Systemic Medications</h3>
                <ul>
                  <li>Methotrexate</li>
                  <li>Cyclosporine</li>
                  <li>Acitretin</li>
                  <li>Apremilast (Otezla)</li>
                </ul>
              </div>
              <div className="treatment-card">
                <h3>Biologics</h3>
                <ul>
                  <li>TNF-alpha inhibitors</li>
                  <li>IL-17 inhibitors</li>
                  <li>IL-23 inhibitors</li>
                  <li>IL-12/23 inhibitors</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="resource-section">
            <h2>Diet & Nutrition</h2>
            <div className="diet-grid">
              <div className="diet-card good">
                <h3>Anti-Inflammatory Foods</h3>
                <ul>
                  <li>Fatty fish (salmon, mackerel, sardines)</li>
                  <li>Leafy greens (spinach, kale)</li>
                  <li>Berries and colorful fruits</li>
                  <li>Turmeric and ginger</li>
                  <li>Olive oil</li>
                  <li>Nuts and seeds</li>
                </ul>
              </div>
              <div className="diet-card caution">
                <h3>Foods to Consider Limiting</h3>
                <ul>
                  <li>Processed and fried foods</li>
                  <li>Refined sugars</li>
                  <li>Alcohol (especially beer)</li>
                  <li>Red meat</li>
                  <li>Dairy (for some individuals)</li>
                  <li>Gluten (for some individuals)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="resource-section">
            <h2>Stress Management</h2>
            <div className="resource-grid">
              <div className="resource-card">
                <h4>Meditation & Mindfulness</h4>
                <p>Regular meditation practice can reduce stress hormones and has been shown to improve psoriasis outcomes in clinical studies.</p>
              </div>
              <div className="resource-card">
                <h4>Exercise</h4>
                <p>Regular physical activity reduces inflammation, improves mood, and helps manage weight — all beneficial for psoriasis management.</p>
              </div>
              <div className="resource-card">
                <h4>Sleep Hygiene</h4>
                <p>Quality sleep is essential for immune function. Aim for 7-9 hours per night with consistent sleep and wake times.</p>
              </div>
              <div className="resource-card">
                <h4>Therapy & Counseling</h4>
                <p>Cognitive behavioral therapy (CBT) can help manage the emotional impact of living with a chronic skin condition.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Resources
