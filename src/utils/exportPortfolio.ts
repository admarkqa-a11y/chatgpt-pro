import type { PortfolioData } from '../types';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createPortfolioHtml(data: PortfolioData): string {
  const title = escapeHtml(data.name || 'My Portfolio');
  const skills = data.skills.map((skill) => `<span class="skill">${escapeHtml(skill)}</span>`).join('\n');
  const projects = data.projects.map((project, index) => `
    <article class="project-card">
      <div class="project-top"><span>0${index + 1} / SELECTED WORK</span><span>${escapeHtml(project.year)}</span></div>
      <div class="project-visual visual-${(index % 3) + 1}"><span>${escapeHtml((project.title || 'P').slice(0, 1).toUpperCase())}</span></div>
      <div class="project-body"><span class="category">${escapeHtml(project.category)}</span><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p><a href="${escapeHtml(project.url || '#')}" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a></div>
    </article>`).join('\n');
  const socials = [
    ['GITHUB', data.github],
    ['LINKEDIN', data.linkedin],
    ['INSTAGRAM', data.instagram],
  ].filter(([, url]) => Boolean(url.trim())).map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${label} ↗</a>`).join('');
  const portfolioJson = JSON.stringify(data).replaceAll('<', '\\u003c');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0b0d12" />
  <meta name="description" content="${escapeHtml(data.bio.slice(0, 155))}" />
  <title>${title} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root{--bg:#0b0d12;--panel:#11151c;--text:#f3f2ed;--muted:#888d99;--line:rgba(255,255,255,.11);--accent:${escapeHtml(data.accent)}}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font-family:Manrope,Arial,sans-serif}a{color:inherit;text-decoration:none}.wrap{width:min(1120px,calc(100% - 56px));margin:auto}.topbar{height:78px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between}.mark{font-size:17px;font-weight:800;letter-spacing:-1px}.mark span,.accent{color:var(--accent)}.nav{display:flex;gap:30px;font:10px 'DM Mono',monospace;letter-spacing:1px;color:#aaa}.nav a:hover,.socials a:hover{color:var(--accent)}.top-index{font:10px 'DM Mono',monospace;color:#737987}.hero{min-height:630px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;position:relative;overflow:hidden;border-bottom:1px solid var(--line)}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.6px;color:var(--accent);text-transform:uppercase}.eyebrow:before{content:'';display:inline-block;width:28px;height:1px;background:var(--accent);vertical-align:middle;margin-right:12px}.hero h1{font-size:clamp(52px,7.5vw,96px);line-height:.98;letter-spacing:-7px;margin:32px 0 12px;max-width:650px}.role{font-size:19px;color:#c5c7cd;margin:0 0 26px}.bio{max-width:480px;font-size:14px;line-height:1.9;color:#9399a5}.cta{display:inline-flex;gap:15px;align-items:center;margin-top:34px;font:11px 'DM Mono',monospace;letter-spacing:1px;border-bottom:1px solid var(--accent);padding-bottom:10px}.hero-art{height:450px;position:relative;display:grid;place-items:center}.hero-art:before{content:'';position:absolute;width:360px;height:360px;border-radius:50%;background:var(--accent);filter:blur(100px);opacity:.12}.hero-art canvas{width:100%;height:100%;position:relative}.art-caption{position:absolute;bottom:30px;left:50%;transform:translateX(-50%);white-space:nowrap;font:9px 'DM Mono',monospace;letter-spacing:1px;color:#9ca2ae}.location{margin-top:26px;display:flex;gap:8px;font:10px 'DM Mono',monospace;color:#9ca2ae}.section{padding:88px 0;border-bottom:1px solid var(--line)}.section-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:48px}.section-head h2{font-size:clamp(32px,4vw,48px);letter-spacing:-2px;margin:12px 0 0}.section-index{font:10px 'DM Mono',monospace;color:#737987}.about-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:80px}.about-grid h3{font-size:clamp(30px,4.5vw,52px);letter-spacing:-2.6px;line-height:1.18;margin:0}.about-grid h3 em{font-family:Georgia,serif;color:var(--accent);font-weight:400}.about-side{color:#a0a5af;font-size:14px;line-height:1.9}.about-side p{margin:0 0 18px}.skill-list{display:flex;flex-wrap:wrap;gap:8px;margin-top:42px}.skill{border:1px solid var(--line);padding:10px 14px;border-radius:99px;color:#d2d4d9;font-size:11px}.projects{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.project-card{background:#11151c;border:1px solid var(--line);border-radius:5px;overflow:hidden}.project-top{padding:16px 17px;display:flex;justify-content:space-between;color:#858b97;font:9px 'DM Mono',monospace;letter-spacing:1px}.project-visual{height:190px;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 48%,#444d5a,#1b2029 62%,#11151c)}.project-visual span{font:italic 130px Georgia,serif;color:var(--accent);opacity:.9;text-shadow:0 12px 60px #000;transform:rotate(-9deg)}.visual-2{background:radial-gradient(circle at 50% 50%,#414054,#1a1b27 65%,#11151c)}.visual-2 span{color:#d7c6ff;transform:rotate(8deg)}.visual-3{background:radial-gradient(circle at 50% 50%,#3d514d,#17201e 65%,#11151c)}.visual-3 span{color:#b0e5d2;transform:rotate(-15deg)}.project-body{padding:20px}.category{font:9px 'DM Mono',monospace;color:var(--accent);text-transform:uppercase;letter-spacing:1px}.project-body h3{font-size:18px;letter-spacing:-.6px;margin:10px 0}.project-body p{font-size:12px;line-height:1.8;color:#9298a4;min-height:66px}.project-body a{display:inline-block;margin-top:15px;font:9px 'DM Mono',monospace;letter-spacing:1px;border-bottom:1px solid var(--accent);padding-bottom:7px}.contact{display:flex;justify-content:space-between;align-items:end;gap:30px}.contact h2{font-size:clamp(42px,7vw,78px);letter-spacing:-5px;line-height:1;margin:14px 0 0}.contact h2 span{color:var(--accent)}.contact-side{max-width:300px;color:#a0a5af;font-size:13px;line-height:1.8}.contact-side a{color:var(--text);font-size:16px;border-bottom:1px solid var(--accent);padding-bottom:5px;display:inline-block;margin-top:14px}.footer{padding:26px 0 36px;display:flex;justify-content:space-between;align-items:center;color:#727986;font:9px 'DM Mono',monospace;letter-spacing:1px}.socials{display:flex;gap:20px}.socials a{color:#b4b8c0}.footer .built{color:#8d929d}@media(max-width:760px){.wrap{width:min(100% - 36px,560px)}.nav{display:none}.hero{grid-template-columns:1fr;padding-top:76px;min-height:0}.hero h1{letter-spacing:-4px}.hero-art{height:330px;grid-row:1}.hero-copy{padding-bottom:62px}.about-grid{grid-template-columns:1fr;gap:28px}.projects{grid-template-columns:1fr}.project-visual{height:220px}.section{padding:68px 0}.contact{display:block}.contact-side{margin-top:28px}.footer{gap:18px;flex-wrap:wrap}.top-index{display:none}}
  </style>
</head>
<body>
  <div class="wrap">
    <header class="topbar"><a class="mark" href="#top">${title.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}<span>.</span></a><nav class="nav"><a href="#about">ABOUT</a><a href="#work">WORK</a><a href="#contact">CONTACT</a></nav><span class="top-index">INDEPENDENT CREATIVE / 2026</span></header>
    <main>
      <section class="hero" id="top"><div class="hero-copy"><div class="eyebrow">${escapeHtml(data.availability)}</div><h1>${title}<span class="accent">.</span></h1><p class="role">${escapeHtml(data.role)}</p><p class="bio">${escapeHtml(data.bio)}</p><a class="cta" href="mailto:${escapeHtml(data.email)}">LET’S TALK ↗</a><div class="location">⌖ ${escapeHtml(data.location)}</div></div><div class="hero-art"><canvas id="scene"></canvas><div class="art-caption">✳ &nbsp; INTERACTIVE FORM STUDY &nbsp; / &nbsp; DRAG TO EXPLORE</div></div></section>
      <section class="section" id="about"><div class="section-head"><div><div class="kicker">01 / A LITTLE ABOUT ME</div><h2>Curiosity meets craft.</h2></div><span class="section-index">ABOUT</span></div><div class="about-grid"><h3>Good work lives at the intersection of <em>curiosity & craft.</em></h3><div class="about-side"><p>${escapeHtml(data.bio)}</p><p>Based in ${escapeHtml(data.location)}. Always exploring new ways to make digital experiences feel more human.</p></div></div><div class="skill-list">${skills}</div></section>
      <section class="section" id="work"><div class="section-head"><div><div class="kicker">02 / SELECTED WORK</div><h2>Things I’ve made.</h2></div><span class="section-index">${String(data.projects.length).padStart(2, '0')} PROJECTS</span></div><div class="projects">${projects || '<p>No projects added yet.</p>'}</div></section>
      <section class="section contact" id="contact"><div><div class="kicker">03 / HAVE A GOOD ONE IN MIND?</div><h2>Let’s make<br />it <span>matter.</span></h2></div><div class="contact-side"><p>Have a project, a question, or just want to say hello? My inbox is always open.</p><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)} ↗</a></div></section>
    </main>
    <footer class="footer"><span>© ${new Date().getFullYear()} ${title.toUpperCase()}</span><div class="socials">${socials}</div><span class="built">DESIGNED WITH INTENTION.</span></footer>
  </div>
  <script type="module">
    import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.182.0/build/three.module.js';
    const portfolio = ${portfolioJson};
    const canvas = document.querySelector('#scene');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 5;
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 3.1); key.position.set(4, 5, 5); scene.add(key);
    const accentLight = new THREE.PointLight(portfolio.accent, 22, 12); accentLight.position.set(-3, -2, 3); scene.add(accentLight);
    const group = new THREE.Group(); scene.add(group);
    const material = new THREE.MeshPhysicalMaterial({ color: portfolio.accent, metalness: 0.65, roughness: 0.2, clearcoat: 0.8 });
    let core;
    if (portfolio.scene === 'orb') core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 5), material);
    else if (portfolio.scene === 'rings') {
      core = new THREE.Group();
      for (let i = 0; i < 3; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.82, .055, 20, 120), new THREE.MeshStandardMaterial({ color: i === 1 ? '#f3f0e8' : portfolio.accent, metalness: .8, roughness: .22 })); ring.rotation.set(.55 + i * .52, .2 + i * .7, i * .35); ring.scale.setScalar(1 + i * .18); core.add(ring); }
      const center = new THREE.Mesh(new THREE.SphereGeometry(.32, 48, 48), material); core.add(center);
    } else core = new THREE.Mesh(new THREE.TorusKnotGeometry(1.02, .3, 180, 24), material);
    group.add(core);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.55, .012, 12, 140), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .35 })); halo.rotation.x = 1.1; group.add(halo);
    const starGeometry = new THREE.BufferGeometry(); const starPositions = new Float32Array(240 * 3); for (let i = 0; i < starPositions.length; i++) starPositions[i] = (Math.random() - .5) * 8; starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3)); const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: portfolio.accent, size: .025, transparent: true, opacity: .7 })); scene.add(stars);
    let pointerDown = false; let previousX = 0; let previousY = 0; let targetX = 0; let targetY = 0;
    canvas.addEventListener('pointerdown', (event) => { pointerDown = true; previousX = event.clientX; previousY = event.clientY; canvas.setPointerCapture(event.pointerId); });
    canvas.addEventListener('pointerup', () => { pointerDown = false; });
    canvas.addEventListener('pointermove', (event) => { if (!pointerDown) return; targetY += (event.clientX - previousX) * .008; targetX += (event.clientY - previousY) * .008; previousX = event.clientX; previousY = event.clientY; });
    function resize(){ const width = canvas.clientWidth || 420; const height = canvas.clientHeight || 420; renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); }
    window.addEventListener('resize', resize); resize();
    function animate(){ requestAnimationFrame(animate); group.rotation.y += .0025; group.rotation.x += (targetX - group.rotation.x) * .04; group.rotation.y += (targetY - group.rotation.y) * .04; stars.rotation.y -= .0002; renderer.render(scene, camera); } animate();
  </script>
</body>
</html>`;
}

export function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
