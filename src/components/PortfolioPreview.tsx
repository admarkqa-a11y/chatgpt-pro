import { Canvas } from '@react-three/fiber';
import { ArrowUpRight, Dribbble, Github, Globe2, Linkedin, MapPin, Sparkles } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { PortfolioData } from '../types';
import Scene3D from './Scene3D';

type PortfolioPreviewProps = { data: PortfolioData };

export default function PortfolioPreview({ data }: PortfolioPreviewProps) {
  const socialLinks = [
    { label: 'GitHub', url: data.github, icon: Github },
    { label: 'LinkedIn', url: data.linkedin, icon: Linkedin },
    { label: 'Instagram', url: data.instagram, icon: Dribbble },
  ].filter((item) => item.url.trim());

  return (
    <section className="preview-shell" aria-label="Live portfolio preview">
      <div className="preview-topbar">
        <div className="preview-label"><span className="live-dot" /> LIVE PREVIEW</div>
        <div className="preview-topbar-right"><span className="device-indicator"><span /> DESKTOP</span><span className="preview-size">1440 × 900</span></div>
      </div>

      <div className="portfolio-page" style={{ '--portfolio-accent': data.accent } as CSSProperties}>
        <header className="portfolio-nav">
          <a className="portfolio-wordmark" href="#top" onClick={(event) => event.preventDefault()}>{(data.name || 'Your Name').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}<span>.</span></a>
          <div className="portfolio-nav-links"><span>ABOUT</span><span>WORK</span><span>CONTACT</span></div>
          <span className="portfolio-nav-index">PORTFOLIO © 26</span>
        </header>

        <section className="portfolio-hero" id="top">
          <div className="hero-copy">
            <div className="hero-eyebrow"><span className="hero-eyebrow-line" /> {data.availability || 'Open to opportunities'}</div>
            <h2>{data.name || 'Your Name'}<span className="hero-period">.</span></h2>
            <p className="hero-role">{data.role || 'Your role goes here'}</p>
            <p className="hero-bio">{data.bio || 'Write a short introduction that tells people what you do and what makes your work different.'}</p>
            <div className="hero-actions"><span className="hero-contact">LET’S TALK <ArrowUpRight size={13} /></span><span className="hero-contact-line" /></div>
          </div>
          <div className="hero-art" aria-label="Interactive 3D object">
            <div className="hero-art-glow" />
            <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
              <Scene3D accent={data.accent} scene={data.scene} />
            </Canvas>
            <div className="art-caption"><Sparkles size={12} /> INTERACTIVE OBJECT <span>DRAG TO EXPLORE</span></div>
            <div className="art-coordinate">FIG. 001 / FORM STUDY</div>
          </div>
          <div className="hero-bottom-line"><span>SCROLL TO EXPLORE</span><span>01 — 04</span></div>
        </section>

        <section className="preview-about">
          <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
          <div className="about-row"><h3>Good work lives<br />at the intersection of<br /><em>curiosity & craft.</em></h3><div className="about-meta"><p><MapPin size={13} /> {data.location || 'Your location'}</p><p><Globe2 size={13} /> {data.website || 'yourwebsite.com'}</p><a href={`mailto:${data.email}`}><ArrowUpRight size={13} /> {data.email || 'your@email.com'}</a></div></div>
          <div className="preview-skills"><span>EXPERTISE</span><div>{data.skills.slice(0, 8).map((skill) => <b key={skill}>{skill}</b>)}</div></div>
        </section>

        <section className="preview-work">
          <div className="work-heading"><div className="section-kicker"><span>02</span> SELECTED WORK</div><span className="work-count">({String(data.projects.length).padStart(2, '0')}) PROJECTS</span></div>
          <div className="preview-project-list">
            {data.projects.slice(0, 3).map((project, index) => (
              <article className="preview-project" key={project.id}>
                <span className="project-num">0{index + 1}</span>
                <div className={`project-art project-art-${index + 1}`}><span>{index === 0 ? 'F' : index === 1 ? 'N' : 'O'}</span><i /></div>
                <div className="project-info"><h4>{project.title || 'Untitled project'}</h4><p>{project.category || 'Creative project'}</p></div>
                <span className="project-year">{project.year}</span>
                <ArrowUpRight className="project-arrow" size={18} />
              </article>
            ))}
            {data.projects.length === 0 && <p className="empty-projects">Add a project in the editor to see it here.</p>}
          </div>
        </section>

        <footer className="preview-footer"><span>© {new Date().getFullYear()} {data.name || 'Your Name'}</span><div>{socialLinks.map(({ label, url, icon: Icon }) => <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon size={14} /></a>)}</div><a href={`mailto:${data.email}`}>LET’S MAKE SOMETHING <ArrowUpRight size={13} /></a></footer>
      </div>
    </section>
  );
}
