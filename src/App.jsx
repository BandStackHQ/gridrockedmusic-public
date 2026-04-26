import { useState, useEffect } from 'react'
import { supabase, BAND_ID } from './supabase'
import './App.css'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [content, setContent] = useState(null)
  const [shows, setShows] = useState([])
  const [members, setMembers] = useState([])
  const [photos, setPhotos] = useState([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)

    // Load band website content
    const { data: websiteData } = await supabase
      .from('band_website_content')
      .select('*')
      .eq('band_id', BAND_ID)
      .single()

    // Load upcoming public shows
    const today = new Date().toISOString().split('T')[0]
    const { data: showsData } = await supabase
      .from('shows')
      .select('*')
      .eq('band_id', BAND_ID)
      .eq('is_public', true)
      .gte('show_date', today)
      .order('show_date')
      .limit(10)

    // Load visible band members
    const { data: membersData } = await supabase
      .from('band_members_public')
      .select('*')
      .eq('band_id', BAND_ID)
      .eq('is_visible', true)
      .order('display_order')

    // Load photos from media collections
    const { data: collectionsData } = await supabase
      .from('media_collections')
      .select('collection_id')
      .eq('band_id', BAND_ID)
      .eq('is_visible', true)
      .limit(1)
      .single()

    let photosData = []
    if (collectionsData) {
      const { data } = await supabase
        .from('media_items')
        .select('*')
        .eq('collection_id', collectionsData.collection_id)
        .eq('item_type', 'photo')
        .order('display_order')
        .limit(6)
      photosData = data || []
    }

    setContent(websiteData)
    setShows(showsData || [])
    setMembers(membersData || [])
    setPhotos(photosData)
    setLoading(false)
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="app">
      <Navigation logoUrl={content?.logo_url} />
      <Hero content={content} />
      <About content={content} />
      <MeetTheBand members={members} />
      <UpcomingShows shows={shows} />
      <Photos photos={photos} />
      <BookUs />
      <Footer content={content} />
    </div>
  )
}

// ========== NAVIGATION ==========
function Navigation({ logoUrl }) {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="nav">
      <div className="nav-container">
        <div className="nav-logo">
          {logoUrl ? (
            <img src={logoUrl} alt="GridRocked" style={{ height: '32px' }} />
          ) : (
            'GRIDR⬥CKED'
          )}
        </div>
        <div className="nav-links">
          <a onClick={() => scrollToSection('about')}>ABOUT</a>
          <a onClick={() => scrollToSection('band')}>THE BAND</a>
          <a onClick={() => scrollToSection('shows')}>SHOWS</a>
          <a onClick={() => scrollToSection('photos')}>PHOTOS</a>
          <a onClick={() => scrollToSection('book')} className="nav-cta">BOOK US</a>
        </div>
      </div>
    </nav>
  )
}

// ========== HERO ==========
function Hero({ content }) {
  const heroStyle = content?.hero_photo_url ? {
    backgroundImage: `url(${content.hero_photo_url})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  } : {}

  return (
    <section className="hero" style={heroStyle}>
      <div className="hero-overlay">
        <div className="container">
          <div className="section-label gold">CLASSIC ROCK · LAKE COUNTRY, GEORGIA</div>
          {content?.logo_url ? (
            <img 
              src={content.logo_url} 
              alt="GridRocked" 
              className="hero-logo-img"
            />
          ) : (
            <h1 className="hero-logo">
              GRIDR⬥CKED
            </h1>
          )}
          <p className="hero-tagline">
            The songs you grew up with. Played live. Played loud. Played well.
          </p>
          <div className="hero-ctas">
            <a href="#book" className="btn-primary">BOOK GRIDROCKED</a>
            <a href="#shows" className="btn-outline">SEE UPCOMING SHOWS</a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ========== ABOUT ==========
function About({ content }) {
  // Split bio by line breaks to create paragraphs
  const bioParagraphs = content?.bio ? content.bio.split('\n').filter(p => p.trim()) : []
  
  return (
    <section id="about" className="section-about">
      <div className="container">
        <div className="section-label">WHO WE ARE</div>
        <h2>{content?.tagline || 'BUILT FOR THE MUSIC. BUILT FOR THE CROWD.'}</h2>
        <div className="about-text">
          {bioParagraphs.length > 0 ? (
            bioParagraphs.map((para, i) => <p key={i}>{para}</p>)
          ) : (
            <>
              <p>GridRocked is a six-piece classic rock cover band rooted in Lake Country, Georgia. We are a group of veteran musicians and performers who live, work, and play right here in the community we love.</p>
              <p>From Van Morrison to Van Halen, Kansas to Boston, the Doobie Brothers to Blondie — we cover the rock, pop, and new wave anthems you grew up with and never stopped loving.</p>
              <p>Every performance is live, high energy, and packed with tight harmonies. No tracks. No recordings. Just real music, played well.</p>
            </>
          )}
        </div>
        <a href="#book" className="btn-primary">BOOK GRIDROCKED</a>
      </div>
    </section>
  )
}

// ========== MEET THE BAND ==========
function MeetTheBand({ members }) {
  if (members.length === 0) return null

  return (
    <section id="band" className="section-band">
      <div className="container">
        <div className="section-label">THE PEOPLE BEHIND THE MUSIC</div>
        <h2>MEET THE BAND</h2>
        <div className="band-grid">
          {members.map(member => (
            <div key={member.member_id} className="band-member">
              <div className="member-photo">
                {member.photo_url ? (
                  <img src={member.photo_url} alt={member.display_name} />
                ) : (
                  <div className="member-placeholder">
                    {member.display_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </div>
                )}
              </div>
              <h3 className="member-name">{member.display_name}</h3>
              <div className="member-instrument">{member.instrument}</div>
              {member.bio_blurb && (
                <p className="member-bio">{member.bio_blurb}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ========== UPCOMING SHOWS ==========
function UpcomingShows({ shows }) {
  return (
    <section id="shows" className="section-shows">
      <div className="container">
        <div className="section-label">CATCH US LIVE</div>
        <h2>UPCOMING SHOWS</h2>
        {shows.length === 0 ? (
          <div className="show-card">
            <h3>More Shows Coming Soon</h3>
            <p>Check back or follow us on Facebook</p>
            <span className="show-badge">TBA</span>
          </div>
        ) : (
          <div className="shows-list">
            {shows.map(show => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function ShowCard({ show }) {
  const date = new Date(show.show_date)
  const formattedDate = date.toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  })

  return (
    <div className="show-card">
      <div className="show-main">
        <h3 className="show-venue">{show.venue_name}</h3>
        <div className="show-location">{show.venue_city}, {show.venue_state}</div>
        <div className="show-date">{formattedDate}</div>
        {show.start_time && <div className="show-time">{show.start_time}</div>}
        {show.show_description && <p className="show-description">{show.show_description}</p>}
      </div>
      <div className="show-meta">
        {show.admission_type === 'free' && <span className="show-badge">FREE</span>}
        {show.admission_type === 'cover_charge' && show.cover_charge && (
          <span className="show-badge">${show.cover_charge} Cover</span>
        )}
        {show.admission_type === 'tickets' && show.ticket_url && (
          <a href={show.ticket_url} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm">
            Get Tickets
          </a>
        )}
        {show.age_restriction && (
          <span className="show-badge">{show.age_restriction.replace('_', ' ')}</span>
        )}
      </div>
    </div>
  )
}

// ========== PHOTOS ==========
function Photos({ photos }) {
  if (photos.length === 0) return null

  return (
    <section id="photos" className="section-photos">
      <div className="container">
        <div className="section-label">FROM THE STAGE</div>
        <h2>PHOTOS</h2>
        <div className="photo-grid">
          {photos.map(photo => (
            <div key={photo.item_id} className="photo-item">
              <img src={photo.photo_url} alt={photo.caption || 'GridRocked live'} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ========== BOOK US ==========
function BookUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    event_date: '',
    event_type: '',
    message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    // TODO: Connect to Supabase Edge Function or email service
    // For now, just show success message
    setTimeout(() => {
      setSubmitted(true)
      setSubmitting(false)
    }, 1000)
  }

  if (submitted) {
    return (
      <section id="book" className="section-book">
        <div className="container">
          <div className="book-success">
            <h2>Thanks for reaching out!</h2>
            <p>We'll get back to you soon.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="book" className="section-book">
      <div className="container">
        <div className="book-grid">
          <div className="book-form-col">
            <div className="section-label">GET IN TOUCH</div>
            <h2>BOOK GRIDROCKED</h2>
            <p className="book-intro">
              Festivals, private events, corporate parties, restaurants, and outdoor venues — we bring the full show wherever you need us. Reach out and let's make it happen.
            </p>
            <form onSubmit={handleSubmit} className="book-form">
              <div className="form-row">
                <div className="form-group">
                  <label>NAME *</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label>EMAIL *</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>PHONE</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="Optional"
                  />
                </div>
                <div className="form-group">
                  <label>EVENT DATE</label>
                  <input 
                    type="date" 
                    value={formData.event_date}
                    onChange={e => setFormData({...formData, event_date: e.target.value})}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>EVENT TYPE</label>
                <select 
                  value={formData.event_type}
                  onChange={e => setFormData({...formData, event_type: e.target.value})}
                >
                  <option value="">Select event type...</option>
                  <option value="festival">Festival</option>
                  <option value="private">Private Event</option>
                  <option value="corporate">Corporate Party</option>
                  <option value="restaurant">Restaurant/Bar</option>
                  <option value="outdoor">Outdoor Venue</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>MESSAGE *</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us about your event — venue, expected attendance, duration, any special requests..."
                />
              </div>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'SENDING...' : 'SEND BOOKING INQUIRY'}
              </button>
            </form>
          </div>
          <div className="book-quote-col">
            <div className="book-quote">
              "REAL MUSIC, PLAYED WELL."
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ========== FOOTER ==========
function Footer({ content }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-logo">GRIDR⬥CKED</div>
        <div className="footer-location">LAKE COUNTRY, GEORGIA</div>
        <div className="footer-social">
          {content?.social_facebook && (
            <a href={content.social_facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          )}
          {content?.social_instagram && (
            <a href={content.social_instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
          {content?.social_youtube && (
            <a href={content.social_youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          )}
          {content?.social_spotify && (
            <a href={content.social_spotify} target="_blank" rel="noopener noreferrer">
              Spotify
            </a>
          )}
          <a href="mailto:gridrockedmusic@gmail.com">
            gridrockedmusic@gmail.com
          </a>
        </div>
        <div className="footer-copyright">
          © {new Date().getFullYear()} GridRocked. All rights reserved.
        </div>
        <div className="footer-bandstack">
          <a href="https://bandstack.io" target="_blank" rel="noopener noreferrer">
            Powered by BandStack
          </a>
        </div>
      </div>
    </footer>
  )
}
