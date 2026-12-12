import { useEffect, useMemo, useState } from "react";
import "./Admin.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const TEAMS = ["Technical Team", "Web Development Team", "Competitive Team", "Content Writing Team", "UI/UX Designing Team", "Media Team", "Event Management Team"];
const STATUSES = ["Pending", "Shortlisted", "Rejected"];

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem("cbToken") || "");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [apps, setApps] = useState([]);
  const [team, setTeam] = useState("All");
  const [status, setStatus] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const [msg, setMsg] = useState("");

  const call = async (path, opts = {}) => {
    const res = await fetch(`${API}${path}`, { ...opts, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...opts.headers } });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) { sessionStorage.removeItem("cbToken"); setToken(""); }
    if (!res.ok) throw new Error(data.message || "Request failed");
    return data;
  };

  useEffect(() => {
    if (!token) return;
    call("/api/applications").then((d) => setApps(d.applications || [])).catch((e) => setMsg(e.message));
  }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

  const doLogin = async (e) => {
    e.preventDefault(); setMsg("");
    try {
      const res = await fetch(`${API}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(login) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.message || "Login failed");
      sessionStorage.setItem("cbToken", d.token); setToken(d.token);
    } catch (err) { setMsg(`${err.message}. Check the email and password.`); }
  };

  const setAppStatus = async (id, s) => {
    try {
      await call(`/api/applications/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: s }) });
      setApps((a) => a.map((x) => (x._id === id ? { ...x, status: s } : x)));
    } catch (e) { setMsg(e.message); }
  };

  const counts = useMemo(() => Object.fromEntries(TEAMS.map((t) => [t, apps.filter((a) => a.primaryRole === t || a.secondaryRole === t).length])), [apps]);
  const shown = apps.filter((a) =>
    (team === "All" || a.primaryRole === team || a.secondaryRole === team) &&
    (status === "All" || a.status === status) &&
    `${a.fullName} ${a.registerNumber} ${a.department}`.toLowerCase().includes(q.toLowerCase()));

  if (!token)
    return (
      <main className="ad-login">
        <form onSubmit={doLogin}>
          <h1>Admin portal</h1>
          <label>Email<input type="email" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} /></label>
          <label>Password<input type="password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} /></label>
          {msg && <p className="ad-err">{msg}</p>}
          <button className="btn">Log in</button>
          <a href="#top">Back to site</a>
        </form>
      </main>
    );

  return (
    <main className="ad">
      <header className="ad-top">
        <h1>Applicants <span>{apps.length}</span></h1>
        <div><a href="#top">View site</a><button onClick={() => { sessionStorage.removeItem("cbToken"); setToken(""); }}>Log out</button></div>
      </header>
      {msg && <p className="ad-err">{msg}</p>}

      <div className="ad-teams">
        {["All", ...TEAMS].map((t) => (
          <button key={t} className={team === t ? "on" : ""} onClick={() => setTeam(t)}>
            <b>{t === "All" ? apps.length : counts[t]}</b>{t === "All" ? "All teams" : t}
          </button>
        ))}
      </div>

      <div className="ad-filters">
        <input placeholder="Search name, register number, department" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>{["All", ...STATUSES].map((s) => <option key={s}>{s}</option>)}</select>
      </div>

      <div className="ad-list">
        {shown.length === 0 && <p className="ad-empty">No applicants match these filters.</p>}
        {shown.map((a) => (
          <article key={a._id} className={`ad-card ${open === a._id ? "open" : ""}`}>
            <button className="ad-row" onClick={() => setOpen(open === a._id ? null : a._id)}>
              <span><strong>{a.fullName}</strong><small>{a.registerNumber} · {a.year} · {a.department}-{a.section}</small></span>
              <span className="ad-role">{a.primaryRole}{a.secondaryRole && <small>also {a.secondaryRole}</small>}</span>
              <span className={`ad-pill ${a.status}`}>{a.status}</span>
            </button>
            {open === a._id && (
              <div className="ad-detail">
                <p><b>Phone</b><a href={`tel:${a.phoneNumber}`}>{a.phoneNumber}</a></p>
                <p><b>Email</b><a href={`mailto:${a.institutionalEmail}`}>{a.institutionalEmail}</a></p>
                <p><b>Skills</b>{a.skills || "—"}</p>
                <p><b>Projects</b>{a.portfolioUrl ? a.portfolioUrl.split(" | ").map((l) => { const url = l.match(/https?:\/\/\S+/)?.[0]; return <a key={l} href={url} target="_blank" rel="noreferrer">{l}</a>; }) : "—"}</p>
                <p className="wide"><b>Why join</b>{a.reason}</p>
                <p><b>Applied</b>{new Date(a.createdAt).toLocaleString()}</p>
                <div className="ad-actions">{STATUSES.map((s) => <button key={s} className={a.status === s ? "on" : ""} onClick={() => setAppStatus(a._id, s)}>{s}</button>)}</div>
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
