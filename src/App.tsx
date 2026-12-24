import { useState } from 'react';
import type { FormEvent } from 'react';

const images = {
  hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85',
  philosophy: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85',
  personal: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85',
  plans: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85',
  group: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85',
  nutrition: 'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=700&q=85',
  trainerOne: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=650&q=85',
  trainerTwo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=650&q=85',
  trainerThree: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=650&q=85',
  trainerFour: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=650&q=85',
  blogMain: 'https://images.unsplash.com/photo-1517838277536-fc1e4a3f6f5d?auto=format&fit=crop&w=1100&q=85',
  blogRun: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=85',
  blogTraining: 'https://images.unsplash.com/photo-1518612111787-6b6f3f4e3f1b?auto=format&fit=crop&w=900&q=85',
};

const facilities = [
  { icon: '♙', title: '1 - Trainer', text: 'Get personal guidance from certified trainers who help you reach your goals safely.' },
  { icon: '♧', title: 'Nutrition Plan', text: 'Simple, balanced nutrition plans built around your body and your lifestyle.' },
  { icon: '✧', title: 'Exclusive Instruments', text: 'Train with modern equipment selected for performance and comfort.' },
  { icon: '⌁', title: 'Shower Facility', text: 'Freshen up after your workout with clean and convenient shower spaces.' },
  { icon: '▣', title: 'Personal Locker', text: 'Keep your essentials secure with your own personal locker.' },
  { icon: '♡', title: 'Fitness Community', text: 'Find your people, stay motivated and celebrate every milestone together.' },
];

const services = [
  { title: 'Personal Training', image: images.personal, color: 'mint' },
  { title: 'Fitness Plans', image: images.plans, color: 'blue' },
  { title: 'Group Fitness Classes', image: images.group, color: 'lavender' },
  { title: 'Nutrition Coaching', image: images.nutrition, color: 'pink' },
];

const trainers = [
  { name: 'Alex Carter', role: 'Personal Trainer', image: images.trainerOne },
  { name: 'Jane Zoe', role: 'Yoga Coach', image: images.trainerTwo },
  { name: 'Ryan Paul', role: 'Strength Coach', image: images.trainerThree },
  { name: 'Andy Roy', role: 'Fitness Trainer', image: images.trainerFour },
];

const testimonials = [
  {
    quote: 'Joining this gym was the best decision. The trainers keep me motivated every day!',
    name: 'Celia Amanda',
    tone: 'rose',
  },
  {
    quote: 'The atmosphere and the coaching helped me become more confident and consistent.',
    name: 'Caleb Hart',
    tone: 'peach',
  },
  {
    quote: 'I feel stronger, healthier and more energetic. I recommend FITBEGIN to everyone.',
    name: 'Harper Quinn',
    tone: 'green',
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      setMessage('Please enter your email address.');
      return;
    }

    setMessage('Thanks! You are on the list.');
    setEmail('');
  }

  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#home" aria-label="FITBEGIN home">
          FIT<span>BEGIN</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '×' : '☰'}
        </button>

        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#trainers" onClick={closeMenu}>Trainers</a>
          <a href="#blog" onClick={closeMenu}>Blog</a>
        </nav>

        <a className="header-button" href="#contact">
          MEMBERS CLUB <span>↗</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow">UNLEASH YOUR POTENTIAL</span>
          <h1>
            Once you start
            <br />
            <em>EXERCISING</em>
            <br />
            Never Stop
          </h1>
          <p>
            It’s time to get stronger, feel better and build a healthier lifestyle.
            Start your fitness journey with a community that moves with you.
          </p>

          <div className="hero-stats">
            <div>
              <strong>500<span>+</span></strong>
              <small>HAPPY MEMBERS</small>
            </div>
            <span className="stat-divider" />
            <div>
              <strong>50<span>+</span></strong>
              <small>EXPERT TRAINERS</small>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-label="Fitness club training photo">
          <div className="hero-orbit" />
          <div className="hero-shield" />
          <div className="hero-photo" style={{ backgroundImage: `url(${images.hero})` }} />
          <div className="floating-stat">
            <span>⚡</span>
            <div>
              <b>100%</b>
              <small>YOUR ENERGY</small>
            </div>
          </div>
          <span className="hero-dot dot-one" />
          <span className="hero-dot dot-two" />
        </div>
      </section>

      <section className="facilities section" id="about">
        <SectionHeading
          eyebrow="WHAT YOU CAN EXPECT"
          title="Top Facilities"
          description="Everything you need to make every workout count."
        />
        <div className="facility-grid">
          {facilities.map((facility) => (
            <article className="facility-card" key={facility.title}>
              <div className="facility-icon" aria-hidden="true">{facility.icon}</div>
              <h3>{facility.title}</h3>
              <p>{facility.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="belief-wrap">
        <div className="belief">
          <div className="belief-copy">
            <span className="tag">OUR PHILOSOPHY</span>
            <h2>We believe in doing the <strong>right thing</strong></h2>
            <p>
              Real progress comes from showing up, staying consistent and enjoying
              the process. We’re here to help you make every step matter.
            </p>
            <div className="belief-points">
              <div>
                <span>◈</span>
                <b>Growth</b>
                <small>Build better habits every day.</small>
              </div>
              <div>
                <span>✦</span>
                <b>Community</b>
                <small>Stronger together, always.</small>
              </div>
            </div>
            <a className="outline-button" href="#services">Learn More <span>↗</span></a>
          </div>
          <div
            className="belief-image"
            role="img"
            aria-label="Members training together at the gym"
            style={{ backgroundImage: `url(${images.philosophy})` }}
          />
        </div>
      </section>

      <section className="services section" id="services">
        <SectionHeading
          eyebrow="FIND YOUR FLOW"
          title="Services"
          description="A little something for every fitness goal."
        />
        <div className="service-grid">
          {services.map((service) => (
            <a className={`service-card ${service.color}`} href="#contact" key={service.title}>
              <div className="service-image" style={{ backgroundImage: `url(${service.image})` }} />
              <div className="service-name">
                <span>{service.title}</span>
                <b aria-hidden="true">↗</b>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="club-banner">
        <div className="club-copy">
          <span className="tag">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>
            Build your best
            <br />
            body at our
            <br />
            <strong>fitness club</strong>
          </h2>
          <p>
            Level up your fitness with expert coaching, energising classes and a
            space designed to help you feel your best.
          </p>
          <a className="light-button" href="#contact">Explore Now <span>↗</span></a>
        </div>

        <div className="club-collage" aria-label="A look inside the fitness club">
          <div className="collage-main" style={{ backgroundImage: `url(${images.group})` }} />
          <div className="collage-small top" style={{ backgroundImage: `url(${images.plans})` }} />
          <div className="collage-small bottom" style={{ backgroundImage: `url(${images.personal})` }} />
          <div className="member-bubble">
            <b>2.5K+</b>
            <small>Happy Members</small>
          </div>
        </div>
      </section>

      <section className="trainers section" id="trainers">
        <SectionHeading
          eyebrow="MEET THE EXPERTS"
          title="Our Trainers"
          description="Passionate people. Personal support. Real results."
        />
        <div className="trainer-grid">
          {trainers.map((trainer) => (
            <article className="trainer-card" key={trainer.name}>
              <div
                className="trainer-photo"
                style={{ backgroundImage: `url(${trainer.image})` }}
                role="img"
                aria-label={`${trainer.name}, ${trainer.role}`}
              />
              <div className="trainer-label">
                <b>{trainer.name}</b>
                <small>{trainer.role}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonials section">
        <SectionHeading
          eyebrow="KIND WORDS"
          title="Testimonial"
          description="A little motivation from our fitness family."
        />
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className={`testimonial ${testimonial.tone}`} key={testimonial.name}>
              <div className="avatar" aria-hidden="true">
                {testimonial.name.split(' ').map((part) => part[0]).join('')}
              </div>
              <p>“{testimonial.quote}”</p>
              <strong className="stars" aria-label="5 out of 5 stars">★★★★★</strong>
              <h3>{testimonial.name}</h3>
              <small>FITBEGIN member</small>
            </article>
          ))}
        </div>
      </section>

      <section className="blog section" id="blog">
        <div className="blog-heading">
          <div>
            <span className="eyebrow">LATEST STORIES</span>
            <h2>BLOG</h2>
          </div>
          <a className="outline-button" href="#contact">Read More <span>↗</span></a>
        </div>

        <div className="blog-grid">
          <article className="blog-feature">
            <div className="blog-feature-image" style={{ backgroundImage: `url(${images.blogMain})` }} />
            <div className="blog-feature-caption">
              <small>FITNESS · 5 MIN READ</small>
              <h3>BEST FULL-BODY<br />HOME GYM MACHINES!</h3>
            </div>
          </article>

          <article className="blog-card blog-mint">
            <small>FITNESS · 4 MIN READ</small>
            <h3>READY, SET, GO! HOW TO START RUNNING TO STAY FIT</h3>
            <p>Small steps can make a big difference. Make running part of your routine.</p>
            <a href="#contact">READ THE STORY ↗</a>
          </article>

          <article className="blog-card blog-blue">
            <div className="blog-card-photo" style={{ backgroundImage: `url(${images.blogRun})` }} />
            <div>
              <small>WELLNESS · 3 MIN READ</small>
              <h3>OVERCOMING LAZINESS IN SPORTS</h3>
              <p>Find a routine you enjoy and keep showing up for yourself.</p>
              <a href="#contact">READ THE STORY ↗</a>
            </div>
          </article>

          <article className="blog-card blog-dark">
            <div className="blog-card-photo" style={{ backgroundImage: `url(${images.blogTraining})` }} />
            <h3>ATHLETIC TRAINING IS TEAM HARD WORK</h3>
          </article>

          <article className="blog-card blog-lilac">
            <small>HEALTH · TRAINING · LIFESTYLE</small>
            <h3>Small habits. Stronger days.</h3>
            <p>Explore more ideas for your fitness journey.</p>
            <div className="chips">
              <span>Healthy food</span>
              <span>Weight goals</span>
              <span>Training</span>
              <span>Lifestyle</span>
              <span>Mindset</span>
            </div>
          </article>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="logo" href="#home">FIT<span>BEGIN</span></a>
            <p>Build healthy habits, find your strength and enjoy every step of your fitness journey.</p>
            <div className="social-links">
              <a href="https://www.instagram.com/" aria-label="Instagram">ig</a>
              <a href="https://www.facebook.com/" aria-label="Facebook">fb</a>
              <a href="https://www.youtube.com/" aria-label="YouTube">yt</a>
            </div>
          </div>

          <div className="footer-links">
            <h3>EXPLORE</h3>
            <a href="#about">About us</a>
            <a href="#services">Services</a>
            <a href="#trainers">Our trainers</a>
            <a href="#blog">Blog</a>
          </div>

          <div className="footer-links">
            <h3>CONTACT</h3>
            <a href="mailto:hello@fitbegin.example">Email us</a>
            <a href="#contact">Membership</a>
            <a href="#contact">Support</a>
          </div>

          <div className="newsletter">
            <h3>GET UPDATES</h3>
            <p>Fitness tips and club news, straight to your inbox.</p>
            <form onSubmit={handleSubscribe}>
              <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage('');
                }}
                required
              />
              <button type="submit" aria-label="Subscribe">↗</button>
            </form>
            {message && <p className="form-message" role="status">{message}</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FITBEGIN. ALL RIGHTS RESERVED.</span>
          <span>MADE FOR A STRONGER YOU.</span>
        </div>
      </footer>
    </main>
  );
}
