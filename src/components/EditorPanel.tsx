import { Plus, Trash2 } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { EditorTab, PortfolioData, Project } from '../types';

type EditorPanelProps = {
  activeTab: EditorTab;
  data: PortfolioData;
  onChange: (patch: Partial<PortfolioData>) => void;
};

const colorPresets = [
  { name: 'Lime', value: '#b7f36b' },
  { name: 'Violet', value: '#a995ff' },
  { name: 'Coral', value: '#ff866c' },
  { name: 'Ice', value: '#7ddcff' },
  { name: 'Amber', value: '#efbd67' },
];

function Field({ label, value, onChange, placeholder, multiline = false }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; multiline?: boolean }) {
  return (
    <label className="field-wrap">
      <span className="field-label">{label}</span>
      {multiline ? <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={4} /> : <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />}
    </label>
  );
}

export default function EditorPanel({ activeTab, data, onChange }: EditorPanelProps) {
  const updateProject = (id: string, patch: Partial<Project>) => {
    onChange({ projects: data.projects.map((project) => project.id === id ? { ...project, ...patch } : project) });
  };

  const addProject = () => {
    const project: Project = {
      id: `project-${Date.now()}`,
      title: 'New project',
      category: 'Digital experience',
      description: 'Add a short description of the project and your contribution.',
      url: 'https://example.com',
      year: String(new Date().getFullYear()),
    };
    onChange({ projects: [...data.projects, project] });
  };

  return (
    <section className="editor-panel">
      <div className="editor-heading"><div><span className="eyebrow">YOUR CONTENT</span><h1>Make it yours<span>.</span></h1></div><span className="step-count">01 <i>/</i> 04</span></div>

      {activeTab === 'profile' && (
        <div className="editor-content">
          <div className="content-intro"><h2>Profile details</h2><p>Start with the essentials. Give visitors a reason to remember you.</p></div>
          <Field label="FULL NAME" value={data.name} onChange={(value) => onChange({ name: value })} placeholder="Your full name" />
          <Field label="YOUR TITLE / ROLE" value={data.role} onChange={(value) => onChange({ role: value })} placeholder="e.g. Product Designer & Developer" />
          <Field label="INTRODUCTION" value={data.bio} onChange={(value) => onChange({ bio: value })} multiline placeholder="A little about what you do..." />
          <div className="field-grid"><Field label="LOCATION" value={data.location} onChange={(value) => onChange({ location: value })} placeholder="City, Country" /><Field label="AVAILABILITY" value={data.availability} onChange={(value) => onChange({ availability: value })} placeholder="Available for projects" /></div>
          <div className="editor-divider" />
          <div className="content-intro compact"><h2>Contact & links</h2><p>Make it easy for people to reach you.</p></div>
          <Field label="EMAIL ADDRESS" value={data.email} onChange={(value) => onChange({ email: value })} placeholder="hello@example.com" />
          <Field label="WEBSITE" value={data.website} onChange={(value) => onChange({ website: value })} placeholder="yourwebsite.com" />
          <Field label="GITHUB URL" value={data.github} onChange={(value) => onChange({ github: value })} placeholder="https://github.com/you" />
          <Field label="LINKEDIN URL" value={data.linkedin} onChange={(value) => onChange({ linkedin: value })} placeholder="https://linkedin.com/in/you" />
          <Field label="INSTAGRAM URL" value={data.instagram} onChange={(value) => onChange({ instagram: value })} placeholder="https://instagram.com/you" />
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="editor-content">
          <div className="content-intro"><h2>Your expertise</h2><p>Highlight the skills, tools, and disciplines you bring to the table.</p></div>
          <Field label="SKILLS (SEPARATE WITH COMMAS)" value={data.skills.join(', ')} onChange={(value) => onChange({ skills: value.split(',').map((skill) => skill.trim()).filter(Boolean) })} multiline placeholder="Design, React, Three.js, Branding..." />
          <div className="skills-live-preview"><span className="field-label">LIVE TAG PREVIEW</span><div>{data.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
          <div className="tip-card"><span className="tip-icon">✳</span><div><b>Keep it focused</b><p>Choose 5–10 relevant skills. A curated list is easier to scan and makes your strengths clearer.</p></div></div>
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="editor-content">
          <div className="content-intro projects-intro"><div><h2>Selected work</h2><p>Show the projects that best represent your craft.</p></div><button className="add-project-btn" onClick={addProject}><Plus size={14} /> ADD PROJECT</button></div>
          {data.projects.map((project, index) => (
            <div className="project-editor-card" key={project.id}>
              <div className="project-editor-header"><span>PROJECT 0{index + 1}</span><button aria-label={`Delete ${project.title}`} onClick={() => onChange({ projects: data.projects.filter((item) => item.id !== project.id) })}><Trash2 size={15} /></button></div>
              <Field label="PROJECT NAME" value={project.title} onChange={(value) => updateProject(project.id, { title: value })} placeholder="Project name" />
              <div className="field-grid"><Field label="CATEGORY" value={project.category} onChange={(value) => updateProject(project.id, { category: value })} placeholder="Brand & web" /><Field label="YEAR" value={project.year} onChange={(value) => updateProject(project.id, { year: value })} placeholder="2026" /></div>
              <Field label="DESCRIPTION" value={project.description} onChange={(value) => updateProject(project.id, { description: value })} multiline placeholder="What did you create?" />
              <Field label="PROJECT URL" value={project.url} onChange={(value) => updateProject(project.id, { url: value })} placeholder="https://example.com" />
            </div>
          ))}
          {data.projects.length === 0 && <div className="no-projects"><span>↗</span><b>Your next great project goes here.</b><p>Add a project to populate your portfolio preview.</p><button onClick={addProject}><Plus size={14} /> ADD YOUR FIRST PROJECT</button></div>}
        </div>
      )}

      {activeTab === 'style' && (
        <div className="editor-content">
          <div className="content-intro"><h2>Set the mood</h2><p>Personalise the colour and 3D object that make your portfolio yours.</p></div>
          <div className="style-section"><span className="field-label">ACCENT COLOUR</span><div className="color-presets">{colorPresets.map((preset) => <button key={preset.value} className={data.accent.toLowerCase() === preset.value.toLowerCase() ? 'color-swatch active' : 'color-swatch'} style={{ '--swatch': preset.value } as CSSProperties} onClick={() => onChange({ accent: preset.value })} aria-label={`${preset.name} accent`} title={preset.name}><span /></button>)}</div><label className="custom-color-field"><span>Custom hex</span><input type="color" value={data.accent} onChange={(event) => onChange({ accent: event.target.value })} /><code>{data.accent.toUpperCase()}</code></label></div>
          <div className="editor-divider" />
          <div className="style-section"><span className="field-label">3D OBJECT</span><div className="scene-options">
            <button className={data.scene === 'torus' ? 'scene-option selected' : 'scene-option'} onClick={() => onChange({ scene: 'torus' })}><span className="scene-icon scene-icon-torus"><i /></span><b>Twist</b><small>Organic form</small></button>
            <button className={data.scene === 'orb' ? 'scene-option selected' : 'scene-option'} onClick={() => onChange({ scene: 'orb' })}><span className="scene-icon scene-icon-orb"><i /></span><b>Orb</b><small>Crystal geometry</small></button>
            <button className={data.scene === 'rings' ? 'scene-option selected' : 'scene-option'} onClick={() => onChange({ scene: 'rings' })}><span className="scene-icon scene-icon-rings"><i /></span><b>Orbit</b><small>Metallic rings</small></button>
          </div></div>
          <div className="tip-card"><span className="tip-icon">✳</span><div><b>Your style, your signature</b><p>Try a colour that contrasts with the dark canvas. The 3D object can be dragged in the preview to explore its shape.</p></div></div>
        </div>
      )}

      <div className="editor-bottom-note"><span className="autosave-dot" /> Changes are saved automatically in this browser.</div>
    </section>
  );
}
