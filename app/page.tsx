import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'
import Nav from './components/Nav'
import Reveal from './components/Reveal'
import Typewriter from './components/Typewriter'
import Spotlight from './components/Spotlight'
import TiltCard from './components/TiltCard'
import Magnetic from './components/Magnetic'
import Icon from './components/Icon'
import Footer from './components/Footer'
import { profile, about, highlights, skills, projects, photos } from './data'

// Splits a word into letters that rise in one after another.
function Letters({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <span className={s.word} aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className={s.letter} style={{ '--i': start + i } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  )
}

const ticker = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'MySQL', 'Express', 'Claude API', 'Java', 'Data pipelines', 'REST APIs', 'Vercel']
const stripA = photos.slice(0, 12)
const stripB = photos.slice(12, 24)

export default function Home() {
  const [first, last] = profile.name.split(' ')

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <Spotlight className={s.hero}>
          <div className={s.aurora} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className={s.grid} aria-hidden="true" />
          <div className={s.spot} aria-hidden="true" />

          <section id="home" className={s.heroInner}>
            <div className={s.heroText}>
              <p className={s.badge}>
                <span className={s.pulse} />
                <Icon name="pin" size={15} />
                {profile.location}
              </p>
              <h1 className={s.name}>
                <span className={s.srOnly}>{profile.name}</span>
                <Letters text={first} />
                <Letters text={last} start={first.length + 2} />
              </h1>
              <p className={s.role}>
                <Typewriter words={profile.roles} className={s.roleText} />
                <span className={s.caret} aria-hidden="true" />
              </p>
              <p className={s.tagline}>{profile.tagline}</p>
              <div className={s.ctaRow}>
                <a href="#projects" className={s.btnPrimary}>
                  View my work <Icon name="arrow" size={18} />
                </a>
                <a href="#contact" className={s.btnGhost}>
                  Get in touch
                </a>
              </div>
            </div>

            <div className={s.portraitWrap}>
              <div className={s.ring} aria-hidden="true" />
              <div className={s.portrait}>
                <Image src={profile.portrait} alt="Kyle Yuen in Hong Kong at night" fill priority sizes="(max-width: 900px) 70vw, 420px" />
              </div>
              <span className={`${s.chip} ${s.chip1}`}>React</span>
              <span className={`${s.chip} ${s.chip2}`}>Python</span>
              <span className={`${s.chip} ${s.chip3}`}>Node.js</span>
              <span className={`${s.chip} ${s.chip4}`}>AI</span>
            </div>
          </section>

          <a href="#about" className={s.scrollCue} aria-label="Scroll to About">
            <span />
          </a>
        </Spotlight>

        {/* Ticker */}
        <div className={s.ticker} aria-label="Tools I use">
          <div className={s.tickerTrack}>
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} aria-hidden={i >= ticker.length}>
                {t}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        {/* About */}
        <section id="about" className={s.section}>
          <span className={s.glowLeft} aria-hidden="true" />
          <div className={s.aboutGrid}>
            <div>
              <Reveal as="p" className={s.eyebrow}>
                About me
              </Reveal>
              <Reveal as="h2" className={s.heading} delay={80}>
                I turn ideas into <span className={s.gradText}>products people use.</span>
              </Reveal>
              {about.map((p, i) => (
                <Reveal as="p" key={i} className={s.body} delay={160 + i * 80}>
                  {p}
                </Reveal>
              ))}
              <Reveal className={s.highlights} delay={320}>
                {highlights.map((h) => (
                  <div key={h.label}>
                    <span>{h.label}</span>
                    <strong>{h.value}</strong>
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className={s.collage} delay={120}>
              {[
                ['/photos/kyleSeattle.jpg', 'Kyle hiking near Seattle'],
                ['/photos/kyleCollegeGrad.jpg', 'Kyle at his college graduation'],
                ['/photos/kyleVancouver.jpg', 'Kyle in a Vancouver forest'],
              ].map(([src, alt], i) => (
                <figure key={src} className={s[`polaroid${i + 1}`]}>
                  <Image src={src} alt={alt} fill sizes="(max-width: 900px) 45vw, 260px" />
                </figure>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className={s.section}>
          <span className={s.glowRight} aria-hidden="true" />
          <Reveal as="p" className={s.eyebrow}>
            Skills
          </Reveal>
          <Reveal as="h2" className={s.heading} delay={80}>
            The <span className={s.gradText}>toolkit</span> I build with.
          </Reveal>
          <div className={s.skillsGrid}>
            {skills.map((group, i) => (
              <Reveal key={group.title} delay={120 + i * 90}>
                <div className={s.skillCard}>
                <div className={s.skillIcon}>
                  <Icon name={group.icon} size={22} />
                </div>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className={s.section}>
          <span className={s.glowLeft} aria-hidden="true" />
          <Reveal as="p" className={s.eyebrow}>
            Featured projects
          </Reveal>
          <Reveal as="h2" className={s.heading} delay={80}>
            Things I&apos;ve <span className={s.gradText}>built.</span>
          </Reveal>
          <div className={s.projectsGrid}>
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={120 + i * 110}>
                <TiltCard className={s.project}>
                  <div className={s.projectInner}>
                    <div className={s.projectArt} style={{ background: p.gradient }} aria-hidden="true">
                      <span>{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p className={s.projectBlurb}>{p.blurb}</p>
                    <ul className={s.projectPoints}>
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <div className={s.stack}>
                      {p.stack.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className={s.projectLinks}>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noreferrer">
                          <Icon name="github" size={17} /> Code
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer">
                          <Icon name="external" size={17} /> Live site
                        </a>
                      )}
                    </div>
                  </div>
                  <span className={s.glare} aria-hidden="true" />
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <Reveal className={s.moreRow} delay={200}>
            <a href={profile.github} target="_blank" rel="noreferrer" className={s.btnGhost}>
              <Icon name="github" size={18} /> More on GitHub
            </a>
          </Reveal>
        </section>

        {/* Photos */}
        <section className={s.photosSection} aria-labelledby="life-heading">
          <div className={s.section} style={{ paddingBottom: 0 }}>
            <Reveal as="p" className={s.eyebrow}>
              Off the clock
            </Reveal>
            <Reveal as="h2" id="life-heading" className={s.heading} delay={80}>
              Traveling, eating and <span className={s.gradText}>exploring.</span>
            </Reveal>
          </div>
          {[stripA, stripB].map((strip, row) => (
            <div key={row} className={`${s.strip} ${row ? s.stripReverse : ''}`}>
              <div className={s.stripTrack}>
                {[...strip, ...strip].map((ph, i) => (
                  <figure key={i} className={s.stripItem} aria-hidden={i >= strip.length}>
                    <Image src={ph.src} alt={i >= strip.length ? '' : ph.alt} fill sizes="240px" />
                  </figure>
                ))}
              </div>
            </div>
          ))}
          <div className={s.moreRow}>
            <Link href="/photos" className={s.btnGhost}>
              See all photos <Icon name="arrow" size={18} />
            </Link>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={s.contact}>
          <div className={s.contactGlow} aria-hidden="true" />
          <Reveal as="p" className={s.eyebrow}>
            Contact
          </Reveal>
          <Reveal as="h2" className={s.contactHeading} delay={80}>
            Let&apos;s build <span className={s.gradText}>something great.</span>
          </Reveal>
          <Reveal as="p" className={s.body} delay={160}>
            Have a project, a role or just want to say hi? My inbox is always open.
          </Reveal>
          <Reveal className={s.contactRow} delay={240}>
            <Magnetic href={`mailto:${profile.email}`} className={s.btnPrimary}>
              <Icon name="mail" size={18} /> {profile.email}
            </Magnetic>
            <Magnetic href={profile.github} external className={s.btnGhost}>
              <Icon name="github" size={18} /> GitHub
            </Magnetic>
            <Magnetic href={profile.linkedin} external className={s.btnGhost}>
              <Icon name="linkedin" size={18} /> LinkedIn
            </Magnetic>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  )
}
