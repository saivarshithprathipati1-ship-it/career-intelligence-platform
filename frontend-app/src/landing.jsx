
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit, ArrowRight, Sparkles, FileSearch, Target,
  BriefcaseBusiness, Radar, Layers3, ChartNoAxesCombined,
  Menu, X, ShieldCheck, TrendingUp, GraduationCap, Zap,
  ChevronRight, MoveUpRight, CheckCircle2
} from "lucide-react";
import { useState } from "react";

const features = [
  { icon: FileSearch, title: "AI Resume Analyzer", text: "Analyze your resume, evaluate ATS compatibility and receive intelligent improvement suggestions.", color: "violet" },
  { icon: Target, title: "Career Intelligence", text: "Discover career paths that match your interests, skills and professional ambitions.", color: "cyan" },
  { icon: BriefcaseBusiness, title: "Smart Job Matching", text: "Find relevant opportunities through intelligent skill and profile matching.", color: "blue" },
  { icon: Radar, title: "Skill Gap Analysis", text: "Identify missing skills and understand exactly what employers expect.", color: "pink" },
  { icon: Layers3, title: "Personalized Roadmap", text: "Follow a structured learning journey designed around your career goals.", color: "orange" },
  { icon: ChartNoAxesCombined, title: "Progress Analytics", text: "Track your career readiness and measure your development over time.", color: "green" }
];

export default function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon"><BrainCircuit size={23} /></span>
          <span>Career<span className="brand-accent">IQ</span></span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("features")}>Features</button>
          <button onClick={() => scrollTo("workflow")}>How it works</button>
          <button onClick={() => scrollTo("about")}>About</button>
        </div>

        <div className="nav-actions">
          <button className="text-button" onClick={() => navigate("/login")}>Login</button>
          <button className="primary-button small-button" onClick={() => navigate("/register")}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="hero-content">
          <motion.div className="announcement"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}>
            <Sparkles size={15} />
            <span>THE FUTURE OF CAREER DEVELOPMENT</span>
            <ChevronRight size={14} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}>
            Your Career.
            <br />
            <span className="gradient-text">Intelligently</span>
            <br />
            Engineered.
          </motion.h1>

          <motion.p className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}>
            Unlock your potential with AI-powered career intelligence.
            Analyze your skills, discover opportunities and build a roadmap
            towards your dream career.
          </motion.p>

          <motion.div className="hero-buttons"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}>
            <button className="primary-button" onClick={() => navigate("/register")}>
              Explore CareerIQ <ArrowRight size={18} />
            </button>
            <button className="secondary-button" onClick={() => scrollTo("workflow")}>
              Discover how it works <MoveUpRight size={17} />
            </button>
          </motion.div>

          <div className="hero-trust">
            <span><CheckCircle2 size={15} /> AI-powered insights</span>
            <span><ShieldCheck size={15} /> Personalized guidance</span>
          </div>
        </div>

        <motion.div className="hero-visual"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="core-orb">
            <div className="core-inner">
              <BrainCircuit size={70} />
              <span>CAREER AI</span>
            </div>
          </div>

          <div className="orbit-node node-one"><BriefcaseBusiness /></div>
          <div className="orbit-node node-two"><GraduationCap /></div>
          <div className="orbit-node node-three"><Target /></div>

          <div className="floating-card card-top">
            <span className="floating-icon purple"><TrendingUp /></span>
            <div><small>Career readiness</small><strong>92.8%</strong></div>
            <span className="positive">+12%</span>
          </div>

          <div className="floating-card card-bottom">
            <span className="floating-icon cyan"><Zap /></span>
            <div><small>AI intelligence</small><strong>Analysis active</strong></div>
            <span className="pulse-dot" />
          </div>
        </motion.div>
      </section>

      <section className="metrics">
        {[
          ["01", "Understand your profile"],
          ["02", "Discover your potential"],
          ["03", "Build your roadmap"],
          ["04", "Move towards your goals"]
        ].map(([number, label]) => (
          <div className="metric" key={number}>
            <strong>{number}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="eyebrow"><Sparkles size={14} /> INTELLIGENCE MEETS OPPORTUNITY</span>
          <h2>Everything you need to<br />
            <span className="gradient-text">build your future.</span>
          </h2>
          <p>A connected career ecosystem designed to transform your skills into opportunities.</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article className="feature-card" key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -7 }}>
                <div className={`feature-icon ${feature.color}`}>
                  <Icon size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <button className="feature-link" onClick={() => navigate("/register")}>
                  Explore feature <ArrowRight size={15} />
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="workflow-copy">
          <span className="eyebrow"><BrainCircuit size={14} /> YOUR CAREER, REIMAGINED</span>
          <h2>From ambition to<br />
            <span className="gradient-text">achievement.</span>
          </h2>
          <p>CareerIQ brings your career journey into one intelligent platform. Understand where you are, discover where you can go and take the next step with confidence.</p>
          <button className="primary-button" onClick={() => navigate("/register")}>
            Explore capabilities <ArrowRight size={17} />
          </button>
        </div>

        <div className="workflow-steps">
          {[
            ["01", "Build your profile", "Bring together your skills, education and experience."],
            ["02", "Analyze your potential", "Get intelligent insights about your career readiness."],
            ["03", "Discover opportunities", "Identify relevant roles and the skills they require."],
            ["04", "Follow your roadmap", "Turn recommendations into measurable progress."]
          ].map(([number, title, description]) => (
            <div className="workflow-step" key={number}>
              <span className="step-number">{number}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="final-cta" id="about">
        <div className="cta-glow" />
        <span className="eyebrow"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>Think beyond a job.<br />
          <span className="gradient-text">Build a career.</span>
        </h2>
        <p>Make informed decisions. Develop meaningful skills. Move forward with intelligence.</p>
        <button className="primary-button" onClick={() => navigate("/register")}>
          Discover CareerIQ <ArrowRight size={18} />
        </button>
      </section>

      <footer>
        <a className="brand" href="#home">
          <span className="brand-icon"><BrainCircuit size={21} /></span>
          <span>Career<span className="brand-accent">IQ</span></span>
        </a>
        <p>Intelligence for every career journey.</p>
        <span className="copyright">© 2026 CareerIQ. All rights reserved.</span>
      </footer>
    </main>
  );
}
