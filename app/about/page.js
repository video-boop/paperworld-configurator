import styles from './about.module.css'

export const metadata = {
  title: 'About Us | Paperworld Inc. — Print Broker, Redding CA',
  description: 'Paperworld Inc. has been serving Redding and Northern California since 1983. Family owned, veteran founded, and built on the belief that one call should handle everything.',
}

export default function AboutPage() {
  return (
    <div className={styles.wrap}>

      {/* Header */}
      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Serving Redding &amp; Northern California since 1983</span>
          <div className={styles.topbarRight}>
            <a href="mailto:Ron@paperworldpro.com">Ron@paperworldpro.com</a>
            <a href="tel:5305495244">(530) 549-5244</a>
          </div>
        </div>
      </div>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="/" className={styles.logo}>
            <img src="https://paperworldpro.com/wp-content/uploads/2026/01/9805F602-9E89-4141-9D35-6469DD7079C8.webp" alt="Paperworld Inc." />
          </a>
          <nav className={styles.nav}>
            <a href="/">Home</a>
            <a href="/services/">Services</a>
            <a href="/about/" className={styles.active}>About</a>
            <a href="/contact/" className={styles.btnQuote}>Get a Quote</a>
          </nav>
        </div>
      </header>

      {/* Page Hero */}
      <section className={styles.pageHero}>
        <div className={styles.heroInner}>
          <span className={styles.tag}>Our Story</span>
          <h1>Built on One Principle:<br />One Call. Done Right.</h1>
          <p>Since 1983, Paperworld has been the trusted print and promotional partner for businesses across Northern California. Family owned. Veteran founded. Always personal.</p>
        </div>
      </section>

      {/* Mission */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.missionGrid}>
            <div className={styles.missionContent}>
              <span className={styles.label}>Our Mission</span>
              <h2>Your Outside Partner for Everything Printed</h2>
              <p>My goal is simple: be there when you need me. Think of me as your outside partner — one call, one conversation, and we handle the rest. That freedom lets you focus on running your business while we bring your vision to life.</p>
              <p>Whether you need a new brand, fresh marketing materials, or support for your next convention or conference, I&apos;m here to help you win. The goal? When the public needs your services, your company is the first name that comes to mind.</p>
              <a href="/contact/" className={styles.btnPrimary}>Let&apos;s Talk →</a>
            </div>
            <div className={styles.missionStats}>
              <div className={styles.stat}>
                <div className={styles.statNum}>40+</div>
                <div className={styles.statLabel}>Years in Business</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNum}>1983</div>
                <div className={styles.statLabel}>Year Founded</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNum}>8</div>
                <div className={styles.statLabel}>Service Categories</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNum}>1</div>
                <div className={styles.statLabel}>Call to Get Started</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div>
              <span className={styles.label}>Our Story</span>
              <h2>From Green Bar Paper to Full-Service Branding</h2>
              <p>Established in 1983 — back when continuous-feed green bar paper ruled the office world. Yes, we were that company. And we still remember it fondly.</p>
              <p>Since then, we&apos;ve grown far beyond forms and checks. Today, we deliver everything from laser forms and checks of all types to full-color print, banners, signage, promotional products, and custom marketing materials — whatever it takes to help your message stand out.</p>
              <p>The business has changed. The commitment hasn&apos;t.</p>
            </div>
            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>1983</div>
                <div className={styles.timelineText}>Founded by Ronald Young Sr. — specializing in business forms and checks</div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>1990s</div>
                <div className={styles.timelineText}>Expanded into full business printing — cards, letterhead, envelopes</div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>2000s</div>
                <div className={styles.timelineText}>Added promotional products and branded merchandise</div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>2010s</div>
                <div className={styles.timelineText}>Signs, banners, apparel, and large format printing added</div>
              </div>
              <div className={styles.timelineItem}>
                <div className={styles.timelineYear}>Today</div>
                <div className={styles.timelineText}>Full-service print broker — one vendor for everything your business needs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className={styles.section}>
        <div className={styles.container}>
          <span className={styles.label} style={{textAlign:'center', display:'block'}}>Why Paperworld</span>
          <h2 className={styles.centerTitle}>What Sets Us Apart</h2>
          <div className={styles.pillarsGrid}>
            <div className={styles.pillar}>
              <div className={styles.pillarIcon}>📍</div>
              <h3>Local</h3>
              <p>Based in Redding, CA — we know our community, our clients, and what works in Northern California.</p>
            </div>
            <div className={styles.pillar}>
              <div className={styles.pillarIcon}>👨‍👩‍👦</div>
              <h3>Family Owned</h3>
              <p>Three generations of care and personal service behind every order. You deal with people, not a call center.</p>
            </div>
            <div className={styles.pillar}>
              <div className={styles.pillarIcon}>🇺🇸</div>
              <h3>Made in USA</h3>
              <p>We source American-made products and work with domestic vendors whenever possible.</p>
            </div>
            <div className={styles.pillar}>
              <div className={styles.pillarIcon}>⭐</div>
              <h3>Veteran Founded</h3>
              <p>Built on the values of discipline, integrity, and a commitment to getting the job done right — every time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <span className={styles.label} style={{textAlign:'center', display:'block'}}>The Team</span>
          <h2 className={styles.centerTitle}>The People Behind Paperworld</h2>
          <div className={styles.teamGrid}>
            <div className={styles.teamCard}>
              <div className={styles.teamAvatar}>
                <img src="https://paperworldpro.com/wp-content/uploads/2026/01/D5AEC5B1-7ED9-486F-89E5-98320E4DED2A.png" alt="Ronald Young Sr." />
              </div>
              <h3>Ronald Young Sr.</h3>
              <span className={styles.teamRole}>Founder</span>
              <p>Ron Sr. founded Paperworld in 1983 with a simple idea — businesses deserve a reliable, personal partner for all their print needs. A veteran who built a business on integrity and hard work.</p>
            </div>
            <div className={styles.teamCard}>
              <div className={styles.teamAvatar}>
                <img src="https://paperworldpro.com/wp-content/uploads/2026/01/593F6F97-C569-4BE1-AEAE-ADEE9C9444C5.webp" alt="Ronald Young Jr." />
              </div>
              <h3>Ronald Young Jr.</h3>
              <span className={styles.teamRole}>Owner</span>
              <p>Ron Jr. grew up in the business and carries forward the same commitment to personal service. He oversees day-to-day operations and is your direct point of contact for every order.</p>
            </div>
            <div className={styles.teamCard}>
              <div className={styles.teamAvatar}>
                <img src="https://paperworldpro.com/wp-content/uploads/2026/01/E386AD6B-9005-4E3F-93A3-1576DB2C1C3B.webp" alt="Julie Young" />
              </div>
              <h3>Julie Young</h3>
              <span className={styles.teamRole}>Associate</span>
              <p>Julie brings warmth and precision to every client interaction. From order coordination to design support, she makes sure every project runs smoothly from start to finish.</p>
            </div>
          </div>
          <blockquote className={styles.pullQuote}>
            &ldquo;From idea to delivery — without the headache.&rdquo;
            <cite>— Bob Wright, Client</cite>
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2>&ldquo;Call us. We&apos;ll take it from there.&rdquo;</h2>
          <p>Ready to work with a print partner who actually picks up the phone?</p>
          <div className={styles.ctaActions}>
            <a href="/contact/" className={styles.btnCta}>Request a Free Quote</a>
            <a href="tel:5305495244" className={styles.btnLight}>Call (530) 549-5244</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 Paperworld Inc. All Rights Reserved. · Redding, CA · Family Owned · Since 1983</span>
          <div className={styles.footerLinks}>
            <a href="/">Home</a>
            <a href="/about/">About</a>
            <a href="/services/">Services</a>
            <a href="/contact/">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  )
}
