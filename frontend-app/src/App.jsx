import { useState } from "react";
import {
  BrowserRouter, Routes, Route, Navigate, Link, useNavigate,
  useLocation
} from "react-router-dom";
import {
  BrainCircuit, LayoutDashboard, FileSearch, BriefcaseBusiness,
  Target, Route as RouteIcon, History, Settings, LogOut, Menu,
  X, Bell, Search, ArrowUpRight, TrendingUp, Clock3, Award,
  ChevronRight, UploadCloud, UserRound, LockKeyhole, Mail,
  Eye, EyeOff, Sparkles, CircleHelp, CheckCircle2
} from "lucide-react";
import Landing from "./Landing";
import "./App.css";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Resume Analyzer", path: "/resume", icon: FileSearch },
  { label: "Career Intelligence", path: "/career", icon: Target },
  { label: "Job Matches", path: "/jobs", icon: BriefcaseBusiness },
  { label: "My Roadmap", path: "/roadmap", icon: RouteIcon },
  { label: "Analysis History", path: "/history", icon: History }
];

function ProtectedRoute({ children }) {
  return localStorage.getItem("careeriq_user")
    ? children
    : <Navigate to="/login" replace />;
}

function AuthPage({ register = false }) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirmPassword: ""
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    if (register && !form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (register && form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (register && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("careeriq_users") || "[]");

    if (register) {
      if (users.some(user => user.email === form.email.toLowerCase())) {
        setError("An account with this email already exists.");
        return;
      }
      users.push({
        name: form.name.trim(),
        email: form.email.toLowerCase(),
        password: form.password
      });
      localStorage.setItem("careeriq_users", JSON.stringify(users));
    } else {
      const user = users.find(
        item => item.email === form.email.toLowerCase() &&
                item.password === form.password
      );
      if (!user) {
        setError("Account not found or password is incorrect. Register first.");
        return;
      }
      localStorage.setItem("careeriq_user", JSON.stringify({
        name: user.name, email: user.email
      }));
      navigate("/dashboard");
      return;
    }

    localStorage.setItem("careeriq_user", JSON.stringify({
      name: form.name.trim(), email: form.email.toLowerCase()
    }));
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <Link to="/" className="brand auth-brand">
        <span className="brand-icon"><BrainCircuit /></span>
        <span>Career<span className="brand-accent">IQ</span></span>
      </Link>

      <div className="auth-card">
        <div className="auth-symbol"><BrainCircuit size={30} /></div>
        <span className="eyebrow">YOUR CAREER JOURNEY STARTS HERE</span>
        <h1>{register ? "Create your account" : "Welcome back"}</h1>
        <p className="auth-subtitle">
          {register
            ? "Build your profile and unlock your career potential."
            : "Sign in to continue your career journey."}
        </p>

        <form onSubmit={submit} className="auth-form">
          {register && (
            <label>
              Full name
              <div className="field-wrap">
                <UserRound size={18} />
                <input name="name" value={form.name} onChange={update}
                  placeholder="Enter your full name" />
              </div>
            </label>
          )}

          <label>
            Email address
            <div className="field-wrap">
              <Mail size={18} />
              <input type="email" name="email" value={form.email}
                onChange={update} placeholder="you@example.com" />
            </div>
          </label>

          <label>
            Password
            <div className="field-wrap">
              <LockKeyhole size={18} />
              <input type={showPassword ? "text" : "password"}
                name="password" value={form.password} onChange={update}
                placeholder="Enter your password" />
              <button type="button" className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>

          {register && (
            <label>
              Confirm password
              <div className="field-wrap">
                <LockKeyhole size={18} />
                <input type="password" name="confirmPassword"
                  value={form.confirmPassword} onChange={update}
                  placeholder="Re-enter your password" />
              </div>
            </label>
          )}

          {error && <p className="form-error">{error}</p>}

          <button className="primary-button auth-submit" type="submit">
            {register ? "Create account" : "Sign in"}
            <ArrowUpRight size={17} />
          </button>
        </form>

        <p className="auth-switch">
          {register ? "Already have an account?" : "New to CareerIQ?"}
          {" "}
          <Link to={register ? "/login" : "/register"}>
            {register ? "Sign in" : "Create account"}
          </Link>
        </p>
        <p className="auth-terms">
          By continuing, you agree to our terms and privacy policy.
        </p>
      </div>
    </div>
  );
}

function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("careeriq_user") || "{}");

  const logout = () => {
    localStorage.removeItem("careeriq_user");
    navigate("/login");
  };

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)} aria-label="Close menu" />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Link to="/dashboard" className="brand sidebar-brand">
          <span className="brand-icon"><BrainCircuit /></span>
          <span>Career<span className="brand-accent">IQ</span></span>
        </Link>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {menuItems.map(item => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`sidebar-link ${active ? "active" : ""}`}>
                <Icon size={19} />
                <span>{item.label}</span>
                {active && <span className="active-indicator" />}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <CircleHelp size={20} />
            <div><strong>Need help?</strong><small>Explore your career tools</small></div>
          </div>
          <button className="sidebar-link logout-button" onClick={logout}>
            <LogOut size={19} /><span>Sign out</span>
          </button>
          <div className="sidebar-profile">
            <div className="avatar">{(user.name || "U").charAt(0).toUpperCase()}</div>
            <div className="profile-text">
              <strong>{user.name || "Career User"}</strong>
              <small>{user.email || "Member"}</small>
            </div>
            <Settings size={17} />
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <button className="mobile-menu-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X /> : <Menu />}
          </button>
          <div className="topbar-search">
            <Search size={17} />
            <input placeholder="Search your career workspace..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar-right">
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} /><span />
            </button>
            <div className="topbar-user">
              <div className="avatar">{(user.name || "U").charAt(0).toUpperCase()}</div>
              <span>{user.name || "User"}</span>
            </div>
          </div>
        </header>
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("careeriq_user") || "{}");
  const firstName = (user.name || "there").split(" ")[0];

  const stats = [
    { label: "Career readiness", value: "72%", change: "+8% this month", icon: TrendingUp, color: "violet" },
    { label: "Skills identified", value: "12", change: "3 skills to improve", icon: Target, color: "cyan" },
    { label: "Job matches", value: "08", change: "Based on your profile", icon: BriefcaseBusiness, color: "blue" },
    { label: "Roadmap progress", value: "35%", change: "4 milestones planned", icon: Award, color: "green" }
  ];

  return (
    <>
      <div className="welcome-banner">
        <div>
          <span className="eyebrow"><Sparkles size={14} /> YOUR CAREER OVERVIEW</span>
          <h1>Welcome back, {firstName} <span>✦</span></h1>
          <p>Your next opportunity starts with one intelligent step.</p>
        </div>
        <div className="welcome-art"><BrainCircuit size={76} /></div>
      </div>

      <div className="dashboard-section-title">
        <div><h2>Your performance</h2><p>An overview of your career development.</p></div>
        <span className="period-label"><Clock3 size={14} /> Demo overview</span>
      </div>

      <div className="stats-grid">
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <div className="stat-card" key={stat.label}>
              <div className={`stat-icon ${stat.color}`}><Icon size={21} /></div>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <small>{stat.change}</small>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <section className="panel readiness-panel">
          <div className="panel-heading"><div><h3>Career readiness</h3><p>Your sample career profile score</p></div><TrendingUp size={20} /></div>
          <div className="readiness-content">
            <div className="score-ring"><div><strong>72%</strong><small>Readiness</small></div></div>
            <div className="score-legend">
              <div><span className="legend-dot purple-dot" />Technical skills <strong>78%</strong></div>
              <div><span className="legend-dot cyan-dot" />Communication <strong>65%</strong></div>
              <div><span className="legend-dot blue-dot" />Experience <strong>58%</strong></div>
            </div>
          </div>
          <p className="demo-note">Illustrative sample data. Your actual score requires profile analysis.</p>
        </section>

        <section className="panel activity-panel">
          <div className="panel-heading"><div><h3>Recommended next steps</h3><p>Suggested actions for your career</p></div><Sparkles size={20} /></div>
          {[
            ["Complete your resume", "Add your education and projects", FileSearch, "/resume"],
            ["Explore career paths", "Find roles aligned with your skills", Target, "/career"],
            ["Review job matches", "Explore suitable opportunities", BriefcaseBusiness, "/jobs"]
          ].map(([title, text, Icon, path]) => (
            <Link to={path} className="recommendation" key={title}>
              <span className="recommendation-icon"><Icon size={19} /></span>
              <span><strong>{title}</strong><small>{text}</small></span>
              <ChevronRight size={17} />
            </Link>
          ))}
        </section>
      </div>

      <section className="panel roadmap-preview">
        <div className="panel-heading">
          <div><h3>Your career roadmap</h3><p>Build progress one milestone at a time.</p></div>
          <Link to="/roadmap" className="panel-link">View roadmap <ArrowUpRight size={15} /></Link>
        </div>
        <div className="progress-track"><span style={{ width: "35%" }} /></div>
        <div className="progress-caption"><span>Overall progress</span><strong>35%</strong></div>
      </section>
    </>
  );
}

function ToolPage({ type }) {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [career, setCareer] = useState({
    interest: "Software Development",
    skills: "Python, JavaScript, SQL",
    experience: "Fresher"
  });
  const [jobSearch, setJobSearch] = useState("");
  const [jobType, setJobType] = useState("All");
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("careeriq_history") || "[]"); }
    catch { return []; }
  });
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem("careeriq_roadmap") || "[]"); }
    catch { return []; }
  });

  const saveHistory = (items) => {
    localStorage.setItem("careeriq_history", JSON.stringify(items));
    setHistory(items);
  };

  const addHistory = (item) => {
    const next = [
      { id: Date.now(), date: new Date().toLocaleString(), ...item },
      ...history
    ];
    saveHistory(next);
  };

  const jobs = [
    { title: "Frontend Developer", company: "TechNova", location: "Remote", type: "Internship", skills: "React, JavaScript, CSS", match: 91 },
    { title: "Python Developer", company: "CodeSphere", location: "Bengaluru", type: "Full-time", skills: "Python, Flask, SQL", match: 88 },
    { title: "Data Analyst Intern", company: "DataWorks", location: "Chennai", type: "Internship", skills: "Excel, SQL, Python", match: 86 },
    { title: "Software Engineer", company: "InnovateX", location: "Hyderabad", type: "Full-time", skills: "Java, DSA, OOP", match: 83 },
    { title: "AI/ML Intern", company: "Neural Labs", location: "Remote", type: "Internship", skills: "Python, AI, Data Science", match: 80 },
    { title: "Backend Developer", company: "CloudStack", location: "Chennai", type: "Full-time", skills: "Node.js, APIs, SQL", match: 78 }
  ];

  const roadmapItems = [
    { id: 1, phase: "Foundation", title: "Master programming fundamentals", detail: "Build a strong foundation in one programming language.", duration: "2 weeks" },
    { id: 2, phase: "Foundation", title: "Learn Data Structures and Algorithms", detail: "Practice arrays, strings, trees, graphs and problem solving.", duration: "4 weeks" },
    { id: 3, phase: "Development", title: "Build practical projects", detail: "Create two portfolio-ready projects.", duration: "3 weeks" },
    { id: 4, phase: "Development", title: "Learn databases and APIs", detail: "Understand SQL, REST APIs and backend integration.", duration: "2 weeks" },
    { id: 5, phase: "Career preparation", title: "Prepare your resume and portfolio", detail: "Document projects, skills and achievements.", duration: "1 week" },
    { id: 6, phase: "Career preparation", title: "Practice interviews and applications", detail: "Practice technical questions and apply for suitable roles.", duration: "Ongoing" }
  ];

  const analyzeResume = () => {
    if (!resumeText.trim()) {
      setMessage("Paste your resume text before running the demo analysis.");
      return;
    }

    const words = resumeText.trim().split(/\s+/).length;
    const keywords = [
      "python", "java", "javascript", "react", "sql", "html", "css",
      "project", "internship", "communication", "leadership", "team",
      "api", "database", "git"
    ];
    const found = keywords.filter(keyword => resumeText.toLowerCase().includes(keyword));
    const score = Math.min(98, Math.max(20, Math.round(Math.min(words / 4, 35) + found.length * 4)));

    addHistory({
      type: "Resume analysis",
      title: file?.name || "Resume text analysis",
      score,
      summary: `${words} words checked; ${found.length} relevant keywords detected.`,
      skills: found
    });
    setMessage(`Demo analysis completed. Your heuristic score is ${score}/100.`);
  };

  const runCareerAssessment = () => {
    if (!career.skills.trim()) {
      setMessage("Enter at least a few skills to continue.");
      return;
    }
    addHistory({
      type: "Career assessment",
      title: career.interest,
      summary: `Interest: ${career.interest}. Experience: ${career.experience}. Skills: ${career.skills}`
    });
    setMessage("Your career profile has been saved. Explore the suggested directions below.");
  };

  const filteredJobs = jobs.filter(job => {
    const searchText = `${job.title} ${job.company} ${job.location} ${job.skills}`.toLowerCase();
    return searchText.includes(jobSearch.toLowerCase()) && (jobType === "All" || job.type === jobType);
  });

  const titleMap = {
    resume: ["AI RESUME INTELLIGENCE", "Resume Analyzer", "Review your resume and identify opportunities to improve it."],
    career: ["CAREER DISCOVERY", "Career Intelligence", "Explore career directions based on your interests and skills."],
    jobs: ["OPPORTUNITY MATCHING", "Smart Job Matches", "Search opportunities using sample career listings."],
    roadmap: ["YOUR DEVELOPMENT JOURNEY", "Personalized Roadmap", "Track your learning milestones and career preparation."],
    history: ["YOUR ACTIVITY", "Analysis History", "Review the analyses and assessments saved in this browser."]
  };
  const [eyebrow, title, description] = titleMap[type] || titleMap.history;

  return (
    <>
      <PageHeading eyebrow={eyebrow} title={title} description={description} />

      {type === "resume" && (
        <section className="panel tool-panel feature-workspace">
          <div className="tool-icon"><FileSearch size={27} /></div>
          <h2>Analyze your resume</h2>
          <p>Upload your document and paste its extracted text below for a browser-based demonstration.</p>
          <label className="upload-zone">
            <UploadCloud size={35} />
            <strong>{file ? file.name : "Choose your resume"}</strong>
            <span>PDF or DOCX · Maximum 5 MB</span>
            <input type="file" accept=".pdf,.doc,.docx" onChange={e => {
              const selected = e.target.files?.[0];
              if (!selected) return;
              if (selected.size > 5 * 1024 * 1024) {
                setMessage("File exceeds the 5 MB limit.");
                setFile(null);
              } else {
                setFile(selected);
                setMessage("File selected. Copy its text into the analysis box below.");
              }
            }} />
            <span className="upload-button">Browse files</span>
          </label>
          <label className="feature-label">
            Resume text
            <textarea value={resumeText} onChange={e => setResumeText(e.target.value)}
              placeholder="Paste your resume text here: summary, education, skills, projects, experience..." rows={9} />
          </label>
          <button className="primary-button" onClick={analyzeResume}>Analyze resume <ArrowUpRight size={17} /></button>
          {message && <p className="tool-message">{message}</p>}
          <p className="demo-note">Demo only: this uses keyword and text-length heuristics. It does not extract PDF/DOCX contents or perform a real ATS/AI evaluation.</p>
        </section>
      )}

      {type === "career" && (
        <section className="panel tool-panel feature-workspace">
          <div className="tool-icon"><Target size={27} /></div>
          <h2>Build your career profile</h2>
          <p>Tell us what you want to pursue. Your answers are saved in this browser.</p>
          <label className="feature-label">Career interest
            <select value={career.interest} onChange={e => setCareer({ ...career, interest: e.target.value })}>
              <option>Software Development</option><option>Data Analyst</option><option>AI Engineer</option>
              <option>Cybersecurity</option><option>Cloud Computing</option><option>UI/UX Design</option>
            </select>
          </label>
          <label className="feature-label">Your skills
            <textarea rows={4} value={career.skills} onChange={e => setCareer({ ...career, skills: e.target.value })}
              placeholder="Example: Python, Java, SQL, communication..." />
          </label>
          <label className="feature-label">Experience level
            <select value={career.experience} onChange={e => setCareer({ ...career, experience: e.target.value })}>
              <option>Fresher</option><option>Student</option><option>0–2 years</option><option>2–5 years</option><option>5+ years</option>
            </select>
          </label>
          <button className="primary-button" onClick={runCareerAssessment}>Save career profile <ArrowUpRight size={17} /></button>
          {message && <p className="tool-message">{message}</p>}
          <div className="feature-results">
            <h3>Explore career directions</h3>
            {[
              ["Software Developer", "Build web, mobile and software applications.", "JavaScript · Python · DSA"],
              ["Data Analyst", "Turn data into useful business insights.", "Excel · SQL · Python"],
              ["AI Engineer", "Build intelligent applications and AI-powered tools.", "Python · APIs · AI"],
              ["Cloud Engineer", "Build and manage scalable cloud infrastructure.", "Linux · Networking · Cloud"]
            ].map(([name, detail, skills]) => (
              <article className="feature-result-card" key={name}>
                <Target size={20} /><div><strong>{name}</strong><p>{detail}</p><small>{skills}</small></div>
              </article>
            ))}
          </div>
          <p className="demo-note">These are illustrative career paths, not personalized AI recommendations.</p>
        </section>
      )}

      {type === "jobs" && (
        <section className="panel tool-panel feature-workspace">
          <div className="tool-icon"><BriefcaseBusiness size={27} /></div>
          <h2>Explore opportunities</h2>
          <p>Search and filter the sample job listings.</p>
          <div className="job-filter-row">
            <input value={jobSearch} onChange={e => setJobSearch(e.target.value)} placeholder="Search role, company, skill or location..." />
            <select value={jobType} onChange={e => setJobType(e.target.value)}>
              <option>All</option><option>Internship</option><option>Full-time</option>
            </select>
          </div>
          <div className="job-list">
            {filteredJobs.map(job => (
              <article className="job-card" key={job.title}>
                <div className="job-card-icon"><BriefcaseBusiness size={22} /></div>
                <div className="job-card-main"><h3>{job.title}</h3><p>{job.company} · {job.location}</p>
                  <div className="job-tags"><span>{job.type}</span><span>{job.skills}</span></div>
                </div>
                <div className="job-match"><strong>{job.match}%</strong><small>Demo match</small></div>
              </article>
            ))}
            {filteredJobs.length === 0 && <p>No sample jobs match your search.</p>}
          </div>
          <p className="demo-note">Sample listings only. These are not live vacancies and the match percentages are illustrative.</p>
        </section>
      )}

      {type === "roadmap" && (
        <section className="panel tool-panel feature-workspace">
          <div className="tool-icon"><RouteIcon size={27} /></div>
          <h2>Your career development plan</h2>
          <p>Mark milestones complete as you progress. Your selections are saved automatically.</p>
          <div className="roadmap-summary">
            <strong>{completed.length} / {roadmapItems.length}</strong><span>milestones completed</span>
            <div className="progress-track"><span style={{ width: `${completed.length / roadmapItems.length * 100}%` }} /></div>
            <small>{Math.round(completed.length / roadmapItems.length * 100)}% complete</small>
          </div>
          {["Foundation", "Development", "Career preparation"].map(phase => (
            <div className="roadmap-phase" key={phase}>
              <h3>{phase}</h3>
              {roadmapItems.filter(item => item.phase === phase).map(item => (
                <label className={`roadmap-task ${completed.includes(item.id) ? "task-done" : ""}`} key={item.id}>
                  <input type="checkbox" checked={completed.includes(item.id)} onChange={e => {
                    const next = e.target.checked ? [...completed, item.id] : completed.filter(id => id !== item.id);
                    localStorage.setItem("careeriq_roadmap", JSON.stringify(next));
                    setCompleted(next);
                  }} />
                  <span className="task-copy"><strong>{item.title}</strong><small>{item.detail}</small><small>Estimated duration: {item.duration}</small></span>
                  {completed.includes(item.id) && <CheckCircle2 size={20} />}
                </label>
              ))}
            </div>
          ))}
        </section>
      )}

      {type === "history" && (
        <section className="panel tool-panel feature-workspace">
          <div className="tool-icon"><History size={27} /></div>
          <div className="history-heading">
            <div><h2>Your analysis history</h2><p>Records created in this browser.</p></div>
            {history.length > 0 && <button className="secondary-button" onClick={() => {
              if (window.confirm("Delete all your saved analysis history?")) saveHistory([]);
            }}>Clear history</button>}
          </div>
          {history.length === 0 ? (
            <div className="empty-state"><History size={35} /><h3>No analysis records yet</h3><p>Run a resume analysis or save a career assessment to see it here.</p></div>
          ) : (
            <div className="history-list">
              {history.map(item => (
                <article className="history-item" key={item.id}>
                  <div className="job-card-icon"><FileSearch size={20} /></div>
                  <div><strong>{item.title}</strong><p>{item.type} · {item.date}</p><small>{item.summary}</small>
                    {item.score > 0 && <small>Demo score: {item.score}/100</small>}
                  </div>
                  <button className="history-delete" aria-label="Delete record" onClick={() => saveHistory(history.filter(row => row.id !== item.id))}><X size={18} /></button>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}

function NotFound() {
  return <div className="not-found"><h1>Page not found</h1><Link to="/dashboard">Return to dashboard</Link></div>;
}

function RoutedApp() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/register" element={<AuthPage register />} />
      <Route path="/dashboard" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/resume" element={<ProtectedRoute><AppLayout><ToolPage type="resume" /></AppLayout></ProtectedRoute>} />
      <Route path="/career" element={<ProtectedRoute><AppLayout><ToolPage type="career" /></AppLayout></ProtectedRoute>} />
      <Route path="/jobs" element={<ProtectedRoute><AppLayout><ToolPage type="jobs" /></AppLayout></ProtectedRoute>} />
      <Route path="/roadmap" element={<ProtectedRoute><AppLayout><ToolPage type="roadmap" /></AppLayout></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><AppLayout><ToolPage type="history" /></AppLayout></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return <BrowserRouter><RoutedApp /></BrowserRouter>;
}