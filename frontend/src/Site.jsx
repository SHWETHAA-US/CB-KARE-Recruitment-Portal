import { useEffect, useRef } from "react";
import "./Site.css";

const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Hero artwork: blocks (code "nodes") that link up when close, pulled toward the cursor
function NodeField() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    let w, h, raf, m = { x: -999, y: -999 };
    const n = window.innerWidth < 700 ? 40 : 90;
    const pts = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .0006, vy: (Math.random() - .5) * .0006, s: 2 + Math.random() * 4 }));
    const size = () => { w = c.width = c.offsetWidth * devicePixelRatio; h = c.height = c.offsetHeight * devicePixelRatio; };
    const move = (e) => { const r = c.getBoundingClientRect(); m = { x: (e.clientX - r.left) * devicePixelRatio, y: (e.clientY - r.top) * devicePixelRatio }; };
    const draw = () => {
      x.clearRect(0, 0, w, h);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1;
        p.px = p.x * w; p.py = p.y * h;
        const d = Math.hypot(p.px - m.x, p.py - m.y);
        if (d < 180 * devicePixelRatio) { p.px += (m.x - p.px) * .08; p.py += (m.y - p.py) * .08; }
      });
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.px - b.px, a.py - b.py), lim = 130 * devicePixelRatio;
        if (d < lim) { x.strokeStyle = `rgba(139,92,246,${1 - d / lim})`; x.lineWidth = 1; x.beginPath(); x.moveTo(a.px, a.py); x.lineTo(b.px, b.py); x.stroke(); }
      }
      pts.forEach((p, i) => { x.fillStyle = i % 4 ? "#8b5cf6" : "#22e4f0"; x.fillRect(p.px - p.s, p.py - p.s, p.s * 2, p.s * 2); });
      if (!reduce()) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    addEventListener("resize", size); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}

const DOMAINS = [
  ["Web Development", "</>", "Build fast, accessible sites and full-stack apps.", "React · Node · MongoDB"],
  ["App Development", "▢", "Ship Android and cross-platform apps people use.", "Kotlin · Flutter · React Native"],
  ["AI & Machine Learning", "◎", "Train models and build intelligent features.", "Python · PyTorch · LLMs"],
  ["UI/UX & Creative Design", "✦", "Design interfaces, brands and visual stories.", "Figma · Canva · Motion"],
  ["Competitive Programming", "∑", "Sharpen problem-solving for contests and interviews.", "DSA · C++ · Codeforces"],
  ["Cloud & DevOps", "☁", "Deploy, automate and scale what we build.", "Docker · CI/CD · AWS"],
  ["Cybersecurity", "⛨", "Break things safely and learn to defend them.", "CTFs · Networks · Linux"],
  ["Content & Community", "✎", "Write, film and run events that bring people in.", "Writing · Media · Events"],
];

const WHY = ["Real projects, not just tutorials", "Work beside people who push you", "Lead events and teams", "Mentorship from seniors", "Creative freedom to try ideas", "A portfolio you can show"];
const STEPS = [["Explore", "Discover the domains and understand the team."], ["Apply", "Complete the application form below."], ["Connect", "Take part in the selection round."], ["Build", "Join the team and start creating."]];

export default function Site() {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current.parentElement;
    // reveal on scroll
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: .15 });
    el.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n));
    // timeline progress + custom cursor
    const line = el.querySelector(".tl-fill"), tl = el.querySelector(".timeline"), dot = el.querySelector(".cursor");
    const onScroll = () => { const r = tl.getBoundingClientRect(); line.style.transform = `scaleY(${Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height))})`; };
    const onMove = (e) => { dot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; dot.classList.toggle("big", !!e.target.closest("a,button,.domain")); };
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("pointermove", onMove);
    setTimeout(() => el.querySelector(".intro")?.classList.add("gone"), 1400);
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("pointermove", onMove); };
  }, []);

  const magnet = (e) => { const b = e.currentTarget, r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; };
  const tilt = (e) => { const c = e.currentTarget, r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    c.style.transform = `perspective(700px) rotateY(${(px - .5) * 14}deg) rotateX(${(.5 - py) * 14}deg)`; c.style.setProperty("--mx", `${px * 100}%`); c.style.setProperty("--my", `${py * 100}%`); };
  const reset = (e) => { e.currentTarget.style.transform = ""; };

  return (
    <div ref={root}>
      <div className="intro" aria-hidden="true"><span>{"{ cb }"}</span></div>
      <div className="cursor" aria-hidden="true" />
      <nav className="nav">
        <a href="#top" className="brand"><img src="/cb-kare-logo.png" alt="" />CB KARE</a>
        <div><a href="#about">About</a><a href="#domains">Domains</a><a href="#process">Process</a><a href="#admin">Admin</a><a href="#apply" className="nav-cta">Apply</a></div>
      </nav>

      <header id="top" className="s-hero">
        <NodeField />
        <h1 className="split">
          {"We don't just code.".split(" ").map((w, i) => <span key={i} style={{ "--d": `${1.4 + i * .08}s` }}>{w}&nbsp;</span>)}
          <br />
          {"We create what's next.".split(" ").map((w, i) => <span key={i} className="cy" style={{ "--d": `${1.75 + i * .08}s` }}>{w}&nbsp;</span>)}
        </h1>
        <p className="s-lead">A community of thinkers, builders and innovators. Bring your curiosity, discover your potential and build the future with Coding Blocks.</p>
        <div className="ctas">
          <a href="#domains" className="mag ghost-btn" onMouseMove={magnet} onMouseLeave={reset}>Explore the team</a>
          <a href="#apply" className="mag btn" onMouseMove={magnet} onMouseLeave={reset}>Join the movement</a>
        </div>
        <a href="#about" className="scroll-hint" aria-label="Scroll down"><i /></a>
      </header>

      <section id="about" className="s-about">
        <h2 className="mega" data-reveal>More than a team.<br />A community.</h2>
        <div className="about-cols">
          {[["What we stand for", "Learning by building, and sharing what we learn."], ["How we work", "Small squads, open code reviews and honest feedback."], ["How we grow", "Workshops, hackathons and seniors who mentor juniors."], ["What's different", "Every member ships something real in their first semester."]].map(([h, p], i) => (
            <div key={h} data-reveal style={{ "--d": `${i * .1}s` }}><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>

      <section id="domains" className="s-domains">
        <h2 className="big-h" data-reveal>Explore our domains</h2>
        <div className="domain-grid">
          {DOMAINS.map(([t, icon, d, sk], i) => (
            <article key={t} className={`domain d${i}`} data-reveal style={{ "--d": `${(i % 4) * .08}s` }} onMouseMove={tilt} onMouseLeave={reset}>
              <span className="d-icon">{icon}</span>
              <h3>{t}</h3><p>{d}</p><small>{sk}</small>
              <a href="#apply">Apply for this</a>
            </article>
          ))}
        </div>
      </section>

      <section className="s-why">
        <h2 className="mega" data-reveal>Your next chapter starts here.</h2>
        <div className="marquee" aria-label={WHY.join(", ")}><div>{[...WHY, ...WHY].map((w, i) => <span key={i}>{w}<b>✦</b></span>)}</div></div>
      </section>

      <section id="process" className="s-process">
        <h2 className="big-h" data-reveal>How recruitment works</h2>
        <ol className="timeline"><div className="tl-fill" />
          {STEPS.map(([t, d], i) => <li key={t} data-reveal><em>0{i + 1}</em><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </section>
    </div>
  );
}
