import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  FaArrowRight,
  FaBell,
  FaCalendarAlt,
  FaChartLine,
  FaClock,
  FaPlay,
  FaRegGem,
  FaSpa,
  FaStar,
  FaUserCircle,
} from 'react-icons/fa'

const storySteps = [
  {
    eyebrow: 'Relax',
    title: 'Sink into a ritual of stillness and soft glow.',
    copy:
      'Warm towels, breath-led rituals, and muted gold light invite the body to exhale before the treatment begins.',
  },
  {
    eyebrow: 'Rejuvenate',
    title: 'Targeted therapies restore tone, clarity, and calm.',
    copy:
      'Skin work, scalp therapy, and mindful massage are layered into a sensory sequence that feels restorative from the first touch.',
  },
  {
    eyebrow: 'Transform',
    title: 'Leave polished, radiant, and emotionally reset.',
    copy:
      'Every appointment resolves into a visible finish: luminous skin, sculpted styling, and a renewed sense of presence.',
  },
]

const services = [
  {
    id: 'aura-facial',
    title: 'Aura Renewal Facial',
    duration: '75 min',
    price: '$140',
    description:
      'Vitamin-rich resurfacing, sculpting massage, and cryo finishing for an instantly luminous complexion.',
    details:
      'Includes skin analysis, enzyme polish, lymphatic massage, LED veil, and personalized finishing serum.',
  },
  {
    id: 'silk-ritual',
    title: 'Silk Hair Ritual',
    duration: '90 min',
    price: '$180',
    description:
      'A restorative wash, steam infusion, scalp therapy, and glossy blowout crafted for silk-like movement.',
    details:
      'Features keratin-safe cleansing, botanical mask, tension-release scalp sequence, and signature glass-hair styling.',
  },
  {
    id: 'body-glow',
    title: 'Golden Body Glow',
    duration: '60 min',
    price: '$125',
    description:
      'A mineral scrub and warm oil ritual that leaves the skin polished, hydrated, and visibly lit from within.',
    details:
      'Begins with dry brushing, continues with champagne sugar polish, then finishes with gold shimmer body butter.',
  },
]

const stylists = ['Mia Laurent', 'Sana Bloom', 'Elena Hart', 'Ava Monroe']
const slots = ['10:00 AM', '11:30 AM', '1:00 PM', '3:30 PM', '6:00 PM']

const galleryItems = [
  {
    type: 'image',
    title: 'Rose Quartz Facial Suite',
    tag: 'Skin Ritual',
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
  },
  {
    type: 'video',
    title: 'Slow Steam Reset',
    tag: 'Immersive Therapy',
    src: 'https://player.vimeo.com/external/434045526.sd.mp4?s=9ef3154fb58631e5e1bafcb2ef241da59a6ac7d0&profile_id=139&oauth2_token_id=57447761',
  },
  {
    type: 'image',
    title: 'Bridal Glow Styling',
    tag: 'Transform',
    src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    type: 'image',
    title: 'Sculpt & Shine Finish',
    tag: 'Hair Couture',
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    type: 'image',
    title: 'Quiet Lounge Ritual',
    tag: 'Relaxation',
    src: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
  },
]

const bookingLabels = ['Service', 'Stylist', 'Schedule', 'Confirm']

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [activeService, setActiveService] = useState(null)
  const [activeMedia, setActiveMedia] = useState(null)
  const [bookingStep, setBookingStep] = useState(0)
  const [booking, setBooking] = useState({
    service: services[0].title,
    stylist: stylists[1],
    date: '2026-04-14',
    time: slots[2],
  })
  const [sliderPosition, setSliderPosition] = useState(58)

  const heroRef = useRef(null)
  const heroVideoRef = useRef(null)
  const sectionRefs = useRef([])
  const galleryTrackRef = useRef(null)
  const bookingPanelRef = useRef(null)
  const adminBarsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      heroTl
        .from('.nav-shell', { y: -30, opacity: 0, duration: 0.7 })
        .from('.hero-kicker, .hero-title-line, .hero-copy, .hero-actions, .hero-metrics .metric-card', {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
        })
        .from('.floating-orb', { scale: 0.6, opacity: 0, stagger: 0.1, duration: 1.1 }, '-=0.8')

      if (heroVideoRef.current) {
        gsap.to(heroVideoRef.current, {
          scale: 1.18,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      sectionRefs.current.forEach((section) => {
        if (!section) return
        gsap.from(section.querySelectorAll('.reveal'), {
          y: 80,
          opacity: 0,
          scale: 0.96,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        })
      })

      if (galleryTrackRef.current) {
        const panels = gsap.utils.toArray('.gallery-panel')
        gsap.to(panels, {
          xPercent: -100 * (panels.length - 1),
          ease: 'none',
          scrollTrigger: {
            trigger: '.gallery-horizontal',
            pin: true,
            scrub: 1,
            snap: 1 / Math.max(1, panels.length - 1),
            end: () => '+=' + galleryTrackRef.current.offsetWidth,
          },
        })
      }

      gsap.from('.booking-step-panel', {
        opacity: 0,
        y: 40,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.booking-shell',
          start: 'top 80%',
        },
      })

      gsap.from(adminBarsRef.current, {
        height: 0,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.admin-dashboard',
          start: 'top 75%',
        },
      })

      gsap.to('.blob', {
        y: 'random(-40, 40)',
        x: 'random(-30, 30)',
        duration: 'random(8, 14)',
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
      })

      gsap.to('.particle', {
        y: 'random(-120, 120)',
        x: 'random(-40, 40)',
        opacity: 'random(0.15, 0.8)',
        duration: 'random(6, 10)',
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.1,
      })
    })

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!bookingPanelRef.current) return
    gsap.fromTo(
      bookingPanelRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
    )
  }, [bookingStep])

  const completion = useMemo(() => ((bookingStep + 1) / bookingLabels.length) * 100, [bookingStep])

  const nextStep = () => setBookingStep((step) => Math.min(step + 1, bookingLabels.length - 1))
  const prevStep = () => setBookingStep((step) => Math.max(step - 1, 0))

  return (
    <div className="app-shell">
      <div className="ambient-background">
        <div className="gradient-wave gradient-wave-a" />
        <div className="gradient-wave gradient-wave-b" />
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="blob blob-c" />
        {[...Array(16)].map((_, index) => (
          <span key={index} className="particle" />
        ))}
      </div>

      <header className="nav-shell">
        <div className="brand-mark">
          <FaRegGem />
          <span>Maison Glow</span>
        </div>
        <nav>
          <a href="#story">Rituals</a>
          <a href="#services">Services</a>
          <a href="#booking">Booking</a>
          <a href="#dashboard">Dashboard</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" ref={heroRef}>
          <video
            ref={heroVideoRef}
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&q=80"
          >
            <source src="https://player.vimeo.com/external/371433846.sd.mp4?s=236a1ff4ec07366a56c48f5726d69f96455ce499&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
          <div className="floating-orb orb-1" />
          <div className="floating-orb orb-2" />
          <div className="floating-orb orb-3" />

          <div className="hero-content">
            <p className="hero-kicker">Luxury salon and spa storytelling</p>
            <h1 className="hero-title">
              <span className="hero-title-line">Where glow, calm,</span>
              <span className="hero-title-line">and cinematic care meet.</span>
            </h1>
            <p className="hero-copy">
              A richly animated beauty destination designed to feel slow, indulgent, and unforgettable from the first scroll.
            </p>
            <div className="hero-actions">
              <a href="#booking" className="primary-btn">
                Book Your Experience <FaArrowRight />
              </a>
              <button className="ghost-btn" onClick={() => setActiveMedia(galleryItems[1])}>
                <FaPlay /> Watch Ritual
              </button>
            </div>
            <div className="hero-metrics">
              <div className="metric-card">
                <span>4.9</span>
                <small>Guest rating</small>
              </div>
              <div className="metric-card">
                <span>12k</span>
                <small>Luxury appointments</small>
              </div>
              <div className="metric-card">
                <span>24/7</span>
                <small>Concierge booking</small>
              </div>
            </div>
          </div>
        </section>

        <section id="story" className="story-shell" ref={(el) => (sectionRefs.current[0] = el)}>
          <div className="section-heading reveal">
            <p className="eyebrow">Cinematic Scroll</p>
            <h2>The journey unfolds in three luxurious movements.</h2>
          </div>
          <div className="story-grid">
            {storySteps.map((step, index) => (
              <article className="story-card reveal" key={step.eyebrow}>
                <span className="story-index">0{index + 1}</span>
                <p className="eyebrow">{step.eyebrow}</p>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="services-shell" ref={(el) => (sectionRefs.current[1] = el)}>
          <div className="section-heading reveal">
            <p className="eyebrow">Signature Services</p>
            <h2>Interactive rituals crafted to lift, restore, and transform.</h2>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <button key={service.id} className="service-card reveal" onClick={() => setActiveService(service)}>
                <div>
                  <p className="service-meta">{service.duration} • {service.price}</p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <span className="service-link">View ritual</span>
              </button>
            ))}
          </div>
        </section>

        <section id="booking" className="booking-shell" ref={(el) => (sectionRefs.current[2] = el)}>
          <div className="section-heading reveal">
            <p className="eyebrow">Modern Booking Flow</p>
            <h2>Designed to feel guided, calm, and premium at every step.</h2>
          </div>
          <div className="booking-layout">
            <div className="booking-progress reveal">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${completion}%` }} />
              </div>
              <div className="progress-labels">
                {bookingLabels.map((label, index) => (
                  <div key={label} className={`progress-pill ${index <= bookingStep ? 'active' : ''}`}>
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="booking-step-panel reveal" ref={bookingPanelRef}>
              {bookingStep === 0 && (
                <div className="step-grid">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      className={`option-card ${booking.service === service.title ? 'selected' : ''}`}
                      onClick={() => setBooking((current) => ({ ...current, service: service.title }))}
                    >
                      <h3>{service.title}</h3>
                      <p>{service.duration}</p>
                    </button>
                  ))}
                </div>
              )}

              {bookingStep === 1 && (
                <div className="step-grid stylists-grid">
                  {stylists.map((stylist) => (
                    <button
                      key={stylist}
                      className={`option-card ${booking.stylist === stylist ? 'selected' : ''}`}
                      onClick={() => setBooking((current) => ({ ...current, stylist }))}
                    >
                      <FaUserCircle />
                      <h3>{stylist}</h3>
                      <p>Luxury stylist</p>
                    </button>
                  ))}
                </div>
              )}

              {bookingStep === 2 && (
                <div className="schedule-shell">
                  <label className="calendar-card">
                    <span>Select date</span>
                    <input
                      type="date"
                      value={booking.date}
                      onChange={(event) => setBooking((current) => ({ ...current, date: event.target.value }))}
                    />
                  </label>
                  <div className="step-grid time-grid">
                    {slots.map((slot) => (
                      <button
                        key={slot}
                        className={`option-card ${booking.time === slot ? 'selected' : ''}`}
                        onClick={() => setBooking((current) => ({ ...current, time: slot }))}
                      >
                        <FaClock />
                        <h3>{slot}</h3>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="confirm-card">
                  <p className="eyebrow">Reservation Summary</p>
                  <h3>{booking.service}</h3>
                  <ul>
                    <li><FaSpa /> {booking.stylist}</li>
                    <li><FaCalendarAlt /> {booking.date}</li>
                    <li><FaClock /> {booking.time}</li>
                  </ul>
                  <button className="primary-btn wide-btn">Confirm Appointment</button>
                </div>
              )}

              <div className="booking-actions">
                <button className="ghost-btn" onClick={prevStep} disabled={bookingStep === 0}>Back</button>
                <button className="primary-btn" onClick={nextStep} disabled={bookingStep === bookingLabels.length - 1}>Continue</button>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-shell" ref={(el) => (sectionRefs.current[3] = el)}>
          <div className="section-heading reveal">
            <p className="eyebrow">Gallery Experience</p>
            <h2>Editorial imagery, ritual films, and tactile motion in one immersive strip.</h2>
          </div>

          <div className="masonry-grid reveal">
            {galleryItems.slice(0, 4).map((item) => (
              <button key={item.title} className="masonry-card" onClick={() => setActiveMedia(item)}>
                {item.type === 'video' ? (
                  <video src={item.src} muted autoPlay loop playsInline />
                ) : (
                  <img src={item.src} alt={item.title} loading="lazy" />
                )}
                <span className="masonry-overlay">
                  <strong>{item.title}</strong>
                  <small>{item.tag}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="gallery-horizontal">
            <div className="gallery-track" ref={galleryTrackRef}>
              {galleryItems.map((item) => (
                <article className="gallery-panel" key={item.title}>
                  <div className="gallery-media">
                    {item.type === 'video' ? (
                      <video src={item.src} muted autoPlay loop playsInline />
                    ) : (
                      <img src={item.src} alt={item.title} loading="lazy" />
                    )}
                  </div>
                  <div className="gallery-copy">
                    <p className="eyebrow">{item.tag}</p>
                    <h3>{item.title}</h3>
                    <p>Luxury motion, soft parallax, and a calm editorial layout turn the gallery into part of the narrative.</p>
                    <button className="ghost-btn" onClick={() => setActiveMedia(item)}>Open fullscreen</button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="before-after reveal">
            <div className="slider-shell" style={{ '--split': `${sliderPosition}%` }}>
              <img
                src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80"
                alt="After styling"
              />
              <div className="slider-before">
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
                  alt="Before styling"
                />
              </div>
              <div className="slider-line" />
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(event) => setSliderPosition(event.target.value)}
            />
          </div>
        </section>

        <section id="dashboard" className="dashboard-shell user-dashboard" ref={(el) => (sectionRefs.current[4] = el)}>
          <div className="section-heading reveal">
            <p className="eyebrow">User Dashboard</p>
            <h2>Personalized, calm, and elegantly informative.</h2>
          </div>
          <div className="dashboard-grid">
            <article className="dashboard-card reveal">
              <FaBell />
              <h3>Upcoming Appointment</h3>
              <p>Silk Hair Ritual with Sana Bloom on April 14 at 1:00 PM.</p>
            </article>
            <article className="dashboard-card reveal">
              <FaChartLine />
              <h3>Glow Progress</h3>
              <div className="ring-chart">
                <div className="ring-fill" />
                <span>82%</span>
              </div>
            </article>
            <article className="dashboard-card reveal">
              <FaStar />
              <h3>Booking History</h3>
              <p>6 rituals completed this season with tailored skincare notes stored securely.</p>
            </article>
          </div>
        </section>

        <section className="dashboard-shell admin-dashboard" ref={(el) => (sectionRefs.current[5] = el)}>
          <div className="section-heading reveal">
            <p className="eyebrow">Admin Dashboard</p>
            <h2>Animated analytics, refined controls, and premium operations visibility.</h2>
          </div>
          <div className="admin-grid">
            <article className="analytics-card reveal">
              <h3>Revenue Pulse</h3>
              <p>$48.2K this month</p>
            </article>
            <article className="analytics-card reveal">
              <h3>Appointments</h3>
              <p>184 confirmed</p>
            </article>
            <article className="analytics-card reveal">
              <h3>Retention</h3>
              <p>91% returning guests</p>
            </article>
          </div>
          <div className="admin-content">
            <div className="chart-card reveal">
              <h3>Service Performance</h3>
              <div className="bar-chart">
                {[72, 88, 64, 93, 58].map((height, index) => (
                  <div key={height} className="bar-column">
                    <div ref={(el) => (adminBarsRef.current[index] = el)} className="bar-fill" style={{ height: `${height}%` }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="table-card reveal">
              <h3>Today’s Concierge Queue</h3>
              <div className="table-row"><span>Mia Laurent</span><span>Facial Suite</span><span>10:00</span></div>
              <div className="table-row"><span>Sana Bloom</span><span>Hair Ritual</span><span>11:30</span></div>
              <div className="table-row"><span>Elena Hart</span><span>Bridal Trial</span><span>2:00</span></div>
            </div>
          </div>
        </section>
      </main>

      {activeService && (
        <div className="modal-shell" onClick={() => setActiveService(null)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <p className="eyebrow">Service Ritual</p>
            <h3>{activeService.title}</h3>
            <p>{activeService.details}</p>
            <div className="modal-meta">
              <span>{activeService.duration}</span>
              <span>{activeService.price}</span>
            </div>
            <button className="primary-btn wide-btn" onClick={() => setActiveService(null)}>Close</button>
          </div>
        </div>
      )}

      {activeMedia && (
        <div className="modal-shell media-modal" onClick={() => setActiveMedia(null)}>
          <div className="media-card" onClick={(event) => event.stopPropagation()}>
            {activeMedia.type === 'video' ? (
              <video src={activeMedia.src} controls autoPlay playsInline />
            ) : (
              <img src={activeMedia.src} alt={activeMedia.title} />
            )}
            <div className="media-copy">
              <p className="eyebrow">{activeMedia.tag}</p>
              <h3>{activeMedia.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
