import { useState } from 'react'
import {
  Briefcase,
  Sparkles,
  LogOut,
  TrendingUp,
  Target,
  FileText,
  Zap,
  Building2,
  MapPin,
  ChevronRight,
  CheckCircle2,
  Award,
  Bell,
  Search
} from 'lucide-react'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'

export default function HomePage({ user }) {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [appliedJobs, setAppliedJobs] = useState([])

  // Extract user's display name or fallback to email prefix
  const userName =
    user?.displayName ||
    (user?.email ? user.email.split('@')[0] : 'Pilot Explorer')

  const userEmail = user?.email || 'user@careerpilot.ai'
  const initialLetter = userName.charAt(0).toUpperCase()

  const handleSignOut = async () => {
    try {
      await signOut(auth)
    } catch (err) {
      console.error('Sign out error:', err)
    }
  }

  const handleApplyJob = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId])
    }
  }

  const recommendedJobs = [
    {
      id: 1,
      title: 'Senior Full Stack Engineer',
      company: 'TechCorp AI',
      location: 'San Francisco, CA (Remote)',
      salary: '$140k - $180k',
      matchScore: 96,
      tags: ['React 19', 'Node.js', 'TypeScript', 'GraphQL'],
    },
    {
      id: 2,
      title: 'AI Solutions Architect',
      company: 'Quantum Dynamics',
      location: 'New York, NY (Hybrid)',
      salary: '$165k - $210k',
      matchScore: 92,
      tags: ['Python', 'PyTorch', 'System Architecture', 'Cloud'],
    },
    {
      id: 3,
      title: 'Product Engineer',
      company: 'NextGen Systems',
      location: 'Austin, TX (Remote)',
      salary: '$130k - $160k',
      matchScore: 89,
      tags: ['React', 'Next.js', 'Tailwind', 'PostgreSQL'],
    },
  ]

  return (
    <div className="home-page-container">
      {/* Background Ambient Glow Orbs */}
      <div className="bg-glow-orb orb-1"></div>
      <div className="bg-glow-orb orb-2"></div>

      {/* Top Navbar */}
      <nav className="home-navbar">
        <div className="nav-container">
          <div className="nav-left">
            <div className="brand-logo">
              <Briefcase size={22} className="logo-icon" />
            </div>
            <span className="brand-name">Career Pilot</span>
            <span className="badge-ai">
              <Sparkles size={11} /> Pro
            </span>
          </div>

          <div className="nav-center">
            <button
              type="button"
              className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              Skill Analytics
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'jobs' ? 'active' : ''}`}
              onClick={() => setActiveTab('jobs')}
            >
              Job Matches
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'resume' ? 'active' : ''}`}
              onClick={() => setActiveTab('resume')}
            >
              Resume AI
            </button>
          </div>

          <div className="nav-right">
            <button type="button" className="icon-btn" title="Notifications">
              <Bell size={18} />
              <span className="notification-dot"></span>
            </button>

            <div className="user-profile-menu">
              {user?.photoURL ? (
                <img src={user.photoURL} alt={userName} className="user-avatar" />
              ) : (
                <div className="user-avatar-placeholder">{initialLetter}</div>
              )}
              <div className="user-nav-details">
                <span className="user-nav-name">{userName}</span>
                <span className="user-nav-email">{userEmail}</span>
              </div>

              <button
                type="button"
                className="signout-btn"
                onClick={handleSignOut}
                title="Sign out of Firebase"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Home Content */}
      <main className="home-main-content">
        {/* Welcome Hero Banner */}
        <section className="welcome-hero-card">
          <div className="hero-left">
            <div className="hero-greeting-badge">
              <Sparkles size={14} /> AI Career Hub Active
            </div>
            <h1 className="welcome-title">
              Welcome back, <span className="highlight-text">{userName}</span>! 👋
            </h1>
            <p className="welcome-subtitle">
              Your career pilot is running. You have <strong className="text-white">3 high-match job recommendations</strong> and <strong className="text-white">2 skill growth insights</strong> available today.
            </p>

            <div className="quick-actions-row">
              <button type="button" className="btn-primary">
                <Zap size={16} />
                <span>Run AI Resume Audit</span>
              </button>
              <button type="button" className="btn-secondary">
                <Search size={16} />
                <span>Explore Tech Jobs</span>
              </button>
            </div>
          </div>

          <div className="hero-right-badge">
            <div className="ai-score-ring">
              <span className="score-number">94%</span>
              <span className="score-label">Career Fit Score</span>
            </div>
          </div>
        </section>

        {/* Stats & Metrics Grid */}
        <section className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon icon-purple">
              <Target size={20} />
            </div>
            <div className="metric-info">
              <span className="metric-label">Target Match Index</span>
              <h3 className="metric-value">94.8%</h3>
              <span className="metric-trend positive">
                <TrendingUp size={12} /> +4.2% this week
              </span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon icon-cyan">
              <Briefcase size={20} />
            </div>
            <div className="metric-info">
              <span className="metric-label">Matched Positions</span>
              <h3 className="metric-value">14 Roles</h3>
              <span className="metric-trend positive">3 New today</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon icon-indigo">
              <FileText size={20} />
            </div>
            <div className="metric-info">
              <span className="metric-label">AI Resume Score</span>
              <h3 className="metric-value">91 / 100</h3>
              <span className="metric-trend text-muted">Top 5% candidate</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon icon-emerald">
              <Award size={20} />
            </div>
            <div className="metric-info">
              <span className="metric-label">Active Applications</span>
              <h3 className="metric-value">{appliedJobs.length + 4} Pending</h3>
              <span className="metric-trend positive">2 Interviews scheduled</span>
            </div>
          </div>
        </section>

        {/* Content Layout Grid: Job Recommendations & Skill Roadmap */}
        <div className="dashboard-content-grid">
          {/* Left Column: Recommended Roles */}
          <div className="dashboard-column left-column">
            <div className="section-header">
              <div>
                <h2 className="section-title">Top Recommended Roles</h2>
                <p className="section-subtitle">Tailored based on your skill graph and experience.</p>
              </div>
              <button type="button" className="link-btn">
                <span>View all (14)</span>
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="jobs-list">
              {recommendedJobs.map((job) => {
                const isApplied = appliedJobs.includes(job.id)
                return (
                  <div key={job.id} className="job-card">
                    <div className="job-card-header">
                      <div className="company-badge">
                        <Building2 size={20} />
                      </div>
                      <div className="job-title-box">
                        <h3 className="job-title">{job.title}</h3>
                        <div className="company-meta">
                          <span className="company-name">{job.company}</span>
                          <span className="meta-dot">•</span>
                          <span className="job-location">
                            <MapPin size={12} /> {job.location}
                          </span>
                        </div>
                      </div>

                      <div className="match-pill">
                        <Sparkles size={12} /> {job.matchScore}% Match
                      </div>
                    </div>

                    <div className="job-tags-row">
                      {job.tags.map((tag, i) => (
                        <span key={i} className="job-tag">
                          {tag}
                        </span>
                      ))}
                      <span className="salary-tag">{job.salary}</span>
                    </div>

                    <div className="job-card-footer">
                      <span className="posted-time">Posted 2 hours ago</span>
                      <button
                        type="button"
                        className={`apply-btn ${isApplied ? 'applied' : ''}`}
                        onClick={() => handleApplyJob(job.id)}
                      >
                        {isApplied ? (
                          <>
                            <CheckCircle2 size={15} />
                            <span>Applied with AI</span>
                          </>
                        ) : (
                          <>
                            <Zap size={15} />
                            <span>1-Click Apply</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Column: Skill Gap Analytics & Progress */}
          <div className="dashboard-column right-column">
            <div className="section-header">
              <div>
                <h2 className="section-title">Skill Target Breakdown</h2>
                <p className="section-subtitle">Skills to boost your match rate to 98%.</p>
              </div>
            </div>

            <div className="skill-roadmap-card">
              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">System Architecture</span>
                  <span className="skill-percent text-emerald">92% Proficient</span>
                </div>
                <div className="skill-track">
                  <div className="skill-bar bg-emerald" style={{ width: '92%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">React 19 & Next.js App Router</span>
                  <span className="skill-percent text-purple">88% Proficient</span>
                </div>
                <div className="skill-track">
                  <div className="skill-bar bg-purple" style={{ width: '88%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">GraphQL & Microservices</span>
                  <span className="skill-percent text-cyan">74% Target Skill</span>
                </div>
                <div className="skill-track">
                  <div className="skill-bar bg-cyan" style={{ width: '74%' }}></div>
                </div>
              </div>

              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">PyTorch & LLM Fine-tuning</span>
                  <span className="skill-percent text-amber">62% Recommended</span>
                </div>
                <div className="skill-track">
                  <div className="skill-bar bg-amber" style={{ width: '62%' }}></div>
                </div>
              </div>

              <div className="skill-cta-box">
                <Sparkles size={18} className="cta-icon" />
                <div>
                  <h4 className="cta-title">Upgrade to AI Skill Coach</h4>
                  <p className="cta-desc">Get personalized project prompts to bridge your skill gap in 14 days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
