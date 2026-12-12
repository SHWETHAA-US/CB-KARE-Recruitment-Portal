import { useEffect, useState } from "react";
import "./App.css";
import Site from "./Site.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const ROLES = {
  Technical: ["Technical Team", "Web Development Team", "Competitive Team"],
  Creative: ["Content Writing Team", "UI/UX Designing Team", "Media Team"],
  Management: ["Event Management Team"],
};
const ALL_ROLES = Object.values(ROLES).flat();
const groupOf = (r) => Object.keys(ROLES).find((g) => ROLES[g].includes(r));

const SKILL_HINTS = {
  Technical: ["React", "Node.js", "MongoDB", "Express", "Python", "Java", "C++", "DSA", "Git"],
  Creative: ["Figma", "Canva", "Photoshop", "Premiere Pro", "Content writing", "Photography"],
  Management: ["Communication", "Event management", "Public speaking", "Leadership", "Teamwork"],
};

const TYPED = ["git clone coding-blocks-kare", "npm install your-ideas", "npm run build --future"];

const empty = {
  name: "", regNo: "", mobile: "", email: "", reason: "", year: "", department: "", section: "",
  primaryRole: "", secondaryRole: "", skills: [], projects: [{ title: "", link: "" }],
};

function Typer() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  useEffect(() => {
    const line = TYPED[i];
    const t = setTimeout(() => {
      if (n < line.length) setN(n + 1);
      else { setN(0); setI((i + 1) % TYPED.length); }
    }, n < line.length ? 70 : 1600);
    return () => clearTimeout(t);
  }, [i, n]);
  return (
    <div className="term" aria-hidden="true">
      <div className="term-bar"><span /><span /><span /></div>
      <p><b>$</b> {TYPED[i].slice(0, n)}<i className="caret" /></p>
    </div>
  );
}

export default function App() {
  const [f, setF] = useState(empty);
  const [skill, setSkill] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const group = groupOf(f.primaryRole);
  const isDesign = [f.primaryRole, f.secondaryRole].some((r) => groupOf(r) === "Creative");

  const addSkill = (s) => {
    const v = s.trim();
    if (v && !f.skills.includes(v)) setF({ ...f, skills: [...f.skills, v] });
    setSkill("");
  };
  const setProject = (idx, k, v) =>
    setF({ ...f, projects: f.projects.map((p, j) => (j === idx ? { ...p, [k]: v } : p)) });

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = "Enter your full name.";
    if (!/^[A-Za-z0-9]{6,15}$/.test(f.regNo)) e.regNo = "Enter a valid register number.";
    if (!/^[6-9]\d{9}$/.test(f.mobile)) e.mobile = "Enter a 10-digit mobile number.";
    ["year", "department", "section", "primaryRole"].forEach((k) => !f[k] && (e[k] = "Required."));
    if (f.secondaryRole && f.secondaryRole === f.primaryRole) e.secondaryRole = "Pick a different team.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter your college email.";
    if (f.reason.trim().length < 10) e.reason = "Write at least one sentence.";
    if (!f.skills.length) e.skills = "Add at least one skill.";
    if (f.projects.some((p) => p.link && !/^https?:\/\//.test(p.link))) e.projects = "Links must start with http:// or https://";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      // Field names match the backend's Application model
      const links = f.projects.filter((p) => p.link);
      const res = await fetch(`${API}/api/applications/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: f.name.trim(),
          registerNumber: f.regNo.trim(),
          phoneNumber: f.mobile,
          institutionalEmail: f.email.trim(),
          year: f.year,
          department: f.department.trim(),
          section: f.section.trim(),
          primaryRole: f.primaryRole,
          secondaryRole: f.secondaryRole,
          domains: [f.primaryRole, f.secondaryRole].filter(Boolean),
          skills: f.skills.join(", "),
          reason: f.reason.trim(),
          portfolioUrl: links.map((p) => (p.title ? `${p.title}: ${p.link}` : p.link)).join(" | "),
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || "Server error");
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setErrors({ form: `Application not sent: ${err.message}. Check your connection and try again.` });
    }
  };

  const Err = ({ k }) => errors[k] ? <small className="err">{errors[k]}</small> : null;

  if (status === "done")
    return (
      <main className="done">
        <div className="burst">{"{ }"}</div>
        <h1>Application sent</h1>
        <p>Thanks, {f.name.split(" ")[0]}. Watch your phone — we’ll reach you at {f.mobile}.</p>
        <a className="btn" href="https://chat.whatsapp.com/E8qESGEgNBnJZYJd15ZBxB">Join the community</a>
      </main>
    );

  return (
    <>
      <Site />
      <section className="apply-wrap"><h2 className="big-h" data-reveal>Your application</h2>
      <form id="apply" className="editor" onSubmit={submit} noValidate>
        <div className="editor-head"><span /><span /><span /><em>application.jsx</em></div>

        <fieldset>
          <legend>You</legend>
          <label>Full name<input value={f.name} onChange={set("name")} /><Err k="name" /></label>
          <label>Register number<input value={f.regNo} onChange={set("regNo")} /><Err k="regNo" /></label>
          <label>Mobile<input inputMode="numeric" maxLength={10} value={f.mobile}
            onChange={(e) => setF({ ...f, mobile: e.target.value.replace(/\D/g, "") })} /><Err k="mobile" /></label>
          <label>College email<input type="email" value={f.email} onChange={set("email")} /><Err k="email" /></label>
        </fieldset>

        <fieldset className="row3">
          <legend>Class</legend>
          <label>Year<select value={f.year} onChange={set("year")}>
            <option value="">Select</option><option>1st Year</option><option>2nd Year</option></select><Err k="year" /></label>
          <label>Department<input value={f.department} onChange={set("department")} placeholder="IT, CSE, ECE…" /><Err k="department" /></label>
          <label>Section<input value={f.section} onChange={set("section")} maxLength={3} /><Err k="section" /></label>
        </fieldset>

        <fieldset>
          <legend>Teams</legend>
          <div className="chips">
            {ALL_ROLES.map((r) => (
              <button type="button" key={r}
                className={`chip ${f.primaryRole === r ? "on" : ""} ${f.secondaryRole === r ? "on2" : ""}`}
                onClick={() => setF({ ...f, primaryRole: r, secondaryRole: f.secondaryRole === r ? "" : f.secondaryRole })}>
                {r}
              </button>
            ))}
          </div>
          <Err k="primaryRole" />
          <label>Secondary team (optional)<select value={f.secondaryRole} onChange={set("secondaryRole")}>
            <option value="">None</option>
            {ALL_ROLES.filter((r) => r !== f.primaryRole).map((r) => <option key={r}>{r}</option>)}
          </select><Err k="secondaryRole" /></label>
        </fieldset>

        <fieldset>
          <legend>Skills</legend>
          <div className="tags">
            {f.skills.map((s) => (
              <span key={s} className="tagpill">{s}
                <button type="button" aria-label={`Remove ${s}`} onClick={() => setF({ ...f, skills: f.skills.filter((x) => x !== s) })}>×</button>
              </span>
            ))}
            <input value={skill} placeholder="Type a skill and press Enter" onChange={(e) => setSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill(skill))} />
          </div>
          <div className="hints">
            {(SKILL_HINTS[group] || SKILL_HINTS.Technical).filter((s) => !f.skills.includes(s)).map((s) =>
              <button type="button" key={s} onClick={() => addSkill(s)}>+ {s}</button>)}
          </div>
          <Err k="skills" />
        </fieldset>

        <fieldset>
          <legend>Projects</legend>
          <p className="note">{isDesign
            ? "Share a Figma or Canva link set to “anyone with the link can view”."
            : "Share a GitHub repo or a live link."}</p>
          {f.projects.map((p, i) => (
            <div className="proj" key={i}>
              <input placeholder="Project name" value={p.title} onChange={(e) => setProject(i, "title", e.target.value)} />
              <input placeholder="https://" value={p.link} onChange={(e) => setProject(i, "link", e.target.value)} />
              {f.projects.length > 1 && <button type="button" aria-label="Remove project"
                onClick={() => setF({ ...f, projects: f.projects.filter((_, j) => j !== i) })}>×</button>}
            </div>
          ))}
          <button type="button" className="ghost" onClick={() => setF({ ...f, projects: [...f.projects, { title: "", link: "" }] })}>Add another project</button>
          <Err k="projects" />
        </fieldset>

        <fieldset>
          <legend>Why us</legend>
          <label>Why do you want to join Coding Blocks KARE?
            <textarea rows={3} value={f.reason} onChange={set("reason")} /><Err k="reason" /></label>
        </fieldset>

        {errors.form && <p className="err big">{errors.form}</p>}
        <button className="btn submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send application"}
        </button>
      </form>

      </section>
      <footer>© 2026 Coding Blocks KARE</footer>
    </>
  );
}
