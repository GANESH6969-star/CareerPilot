import { useState, useEffect } from 'react'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User as UserIcon,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  TrendingUp,
  ShieldCheck,
  Zap,
  KeyRound,
  LogOut
} from 'lucide-react'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { auth, googleProvider, githubProvider } from '../firebase'
import ForgotPasswordModal from './ForgotPasswordModal'

export default function LoginCard() {
  const [activeTab, setActiveTab] = useState('login') // 'login' | 'signup'
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    rememberMe: true,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [socialLoading, setSocialLoading] = useState(null) // 'google' | 'github' | null
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [currentUser, setCurrentUser] = useState(null)
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false)

  // Listen to Firebase Auth state change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user)
      } else {
        setCurrentUser(null)
      }
    })
    return () => unsubscribe()
  }, [])

  // Quick Demo fill function
  const fillDemo = () => {
    setFormData({
      fullName: 'Alex Vance',
      email: 'demo.alex@careerpilot.ai',
      password: 'CareerPilot2026!#',
      rememberMe: true,
    })
    setErrors({})
    setAuthError('')
    setSuccessMessage('')
  }

  // Map Firebase errors to human readable messages
  const getFirebaseErrorMessage = (errorCode, defaultMessage) => {
    switch (errorCode) {
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Invalid email or password. Please verify your credentials.'
      case 'auth/email-already-in-use':
        return 'An account with this email address already exists. Try signing in instead.'
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.'
      case 'auth/popup-closed-by-user':
        return 'Sign-in popup was closed before completing authentication.'
      case 'auth/network-request-failed':
        return 'Network connection error. Please check your internet connection.'
      default:
        return defaultMessage || 'An unexpected error occurred. Please try again.'
    }
  }

  // Handle Input Changes
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
    if (authError) setAuthError('')
    if (successMessage) setSuccessMessage('')
  }

  // Email format checker
  const isEmailValid = /\S+@\S+\.\S+/.test(formData.email)

  // Calculate Password Strength (0 to 100)
  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: '' }
    let score = 0
    if (pass.length >= 8) score += 30
    if (/[A-Z]/.test(pass)) score += 20
    if (/[0-9]/.test(pass)) score += 25
    if (/[^A-Za-z0-9]/.test(pass)) score += 25

    if (score < 40) return { score, label: 'Weak', color: '#f87171' }
    if (score < 80) return { score, label: 'Medium', color: '#fbbf24' }
    return { score, label: 'Strong', color: '#34d399' }
  }

  const passwordStrength = calculatePasswordStrength(formData.password)

  // Client Validation
  const validateForm = () => {
    const newErrors = {}
    if (activeTab === 'signup' && !formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }
    if (!formData.email) {
      newErrors.email = 'Email address is required'
    } else if (!isEmailValid) {
      newErrors.email = 'Please enter a valid email format'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (activeTab === 'signup' && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle Form Submit (Sign In / Sign Up with Firebase Auth)
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setAuthError('')
    setSuccessMessage('')

    try {
      if (activeTab === 'login') {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        )
        const name = userCredential.user.displayName || userCredential.user.email
        setSuccessMessage(`Welcome back, ${name}! Signed in successfully.`)
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        )
        if (formData.fullName.trim()) {
          await updateProfile(userCredential.user, {
            displayName: formData.fullName,
          })
        }
        setSuccessMessage('Account created successfully in Firebase Auth! Welcome to Career Pilot.')
      }
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err.code, err.message))
    } finally {
      setIsSubmitting(false)
    }
  }

  // Social Login Handler (Google / GitHub)
  const handleSocialLogin = async (providerName) => {
    setSocialLoading(providerName)
    setAuthError('')
    setSuccessMessage('')

    const provider = providerName === 'google' ? googleProvider : githubProvider

    try {
      const result = await signInWithPopup(auth, provider)
      const name = result.user.displayName || result.user.email
      setSuccessMessage(`Successfully authenticated via ${providerName === 'google' ? 'Google' : 'GitHub'} as ${name}.`)
    } catch (err) {
      setAuthError(getFirebaseErrorMessage(err.code, err.message))
    } finally {
      setSocialLoading(null)
    }
  }

  // Sign Out Handler
  const handleSignOut = async () => {
    try {
      await signOut(auth)
      setSuccessMessage('Logged out successfully.')
      setAuthError('')
    } catch (err) {
      setAuthError('Failed to sign out: ' + err.message)
    }
  }

  return (
    <div className="login-page-container">
      {/* Background Ambient Glow Orbs */}
      <div className="bg-glow-orb orb-1"></div>
      <div className="bg-glow-orb orb-2"></div>
      <div className="bg-glow-orb orb-3"></div>

      <div className="login-card-wrapper">
        {/* Left Side: Brand Showcase & Value Proposition */}
        <div className="showcase-panel">
          <div className="showcase-content">
            <div className="brand-header">
              <div className="brand-logo">
                <Briefcase size={26} className="logo-icon" />
              </div>
              <span className="brand-name">Career Pilot</span>
              <span className="badge-ai">
                <Sparkles size={12} /> AI Powered
              </span>
            </div>

            <div className="showcase-hero">
              <h1 className="hero-title">
                Accelerate Your Career with AI Insights
              </h1>
              <p className="hero-subtitle">
                Join over 50,000+ professionals discovering tailored job matches, resume optimization, and skill path guidance.
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-icon-box">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <h4>Skill Gap Analytics</h4>
                  <p>Real-time market insights tailored to your target tech stack.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-box">
                  <Zap size={18} />
                </div>
                <div>
                  <h4>Smart Match Engine</h4>
                  <p>Instant job placement scoring with personalized recommendations.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-box">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4>Firebase Secured Auth</h4>
                  <p>Enterprise grade security with multi-factor & OAuth support.</p>
                </div>
              </div>
            </div>

            {/* Testimonial Card */}
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar">SJ</div>
                <div>
                  <div className="avatar-name">Sarah Jenkins</div>
                  <div className="avatar-role">Landed Sr. Software Engineer at Meta</div>
                </div>
              </div>
              <p className="testimonial-text">
                &ldquo;Career Pilot helped me target missing skill gaps and optimized my application. Secured 3 offers in two weeks!&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Authentication Form */}
        <div className="auth-panel">
          {currentUser ? (
            /* Active Authenticated Session Card */
            <div className="user-session-card">
              <div className="session-badge">
                <CheckCircle2 size={32} className="text-emerald" />
              </div>
              <h2 className="auth-title">Active Firebase Session</h2>
              <p className="auth-subtitle">You are currently signed in as:</p>
              
              <div className="user-profile-box">
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="User Avatar" className="user-avatar-img" />
                ) : (
                  <div className="avatar large-avatar">
                    {(currentUser.displayName || currentUser.email || 'U')[0].toUpperCase()}
                  </div>
                )}
                <div className="user-info">
                  <div className="user-name">{currentUser.displayName || 'Career Pilot User'}</div>
                  <div className="user-email">{currentUser.email}</div>
                  <span className="uid-badge">UID: {currentUser.uid.substring(0, 12)}...</span>
                </div>
              </div>

              <button
                type="button"
                className="btn-primary full-width"
                onClick={handleSignOut}
              >
                <LogOut size={18} />
                <span>Sign Out of Firebase</span>
              </button>
            </div>
          ) : (
            <>
              <div className="auth-header">
                <div className="tab-switcher">
                  <button
                    type="button"
                    className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab('login')
                      setErrors({})
                      setAuthError('')
                      setSuccessMessage('')
                    }}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab('signup')
                      setErrors({})
                      setAuthError('')
                      setSuccessMessage('')
                    }}
                  >
                    Create Account
                  </button>
                </div>

                <button
                  type="button"
                  className="demo-fill-btn"
                  onClick={fillDemo}
                  title="Click to fill test credentials"
                >
                  <KeyRound size={14} />
                  <span>Fill Demo</span>
                </button>
              </div>

              <div className="auth-body">
                <h2 className="auth-title">
                  {activeTab === 'login' ? 'Welcome back' : 'Create your account'}
                </h2>
                <p className="auth-subtitle">
                  {activeTab === 'login'
                    ? 'Enter your Firebase credentials to access your career portal.'
                    : 'Register with Firebase Auth. No credit card required.'}
                </p>

                {/* Success Banner */}
                {successMessage && (
                  <div className="alert-banner alert-success">
                    <CheckCircle2 size={18} />
                    <span>{successMessage}</span>
                  </div>
                )}

                {/* Firebase Error Alert Banner */}
                {authError && (
                  <div className="alert-banner alert-danger">
                    <AlertCircle size={18} />
                    <span>{authError}</span>
                  </div>
                )}

                {/* Social Logins */}
                <div className="social-buttons">
                  <button
                    type="button"
                    className="social-btn"
                    onClick={() => handleSocialLogin('google')}
                    disabled={socialLoading !== null || isSubmitting}
                  >
                    {socialLoading === 'google' ? (
                      <span className="spinner-loader"></span>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24">
                          <path
                            fill="#EA4335"
                            d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
                          />
                          <path
                            fill="#4285F4"
                            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C1.2 8.7.8 10.3.8 12s.4 3.3 1.1 4.7l3.7-1.9z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
                          />
                        </svg>
                        <span>Google</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="social-btn"
                    onClick={() => handleSocialLogin('github')}
                    disabled={socialLoading !== null || isSubmitting}
                  >
                    {socialLoading === 'github' ? (
                      <span className="spinner-loader"></span>
                    ) : (
                      <>
                        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                        <span>GitHub</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="auth-divider">
                  <span>or continue with email</span>
                </div>

                {/* Main Form */}
                <form onSubmit={handleSubmit} className="auth-form" noValidate>
                  {/* Full Name field (Sign Up mode only) */}
                  {activeTab === 'signup' && (
                    <div className="input-group">
                      <label htmlFor="fullName" className="input-label">Full Name</label>
                      <div className={`input-wrapper ${errors.fullName ? 'input-error' : ''}`}>
                        <UserIcon className="input-icon" size={18} />
                        <input
                          id="fullName"
                          type="text"
                          placeholder="Alex Vance"
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      {errors.fullName && (
                        <span className="error-text">
                          <AlertCircle size={12} /> {errors.fullName}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Email Address */}
                  <div className="input-group">
                    <label htmlFor="email" className="input-label">Work Email</label>
                    <div className={`input-wrapper ${errors.email ? 'input-error' : ''}`}>
                      <Mail className="input-icon" size={18} />
                      <input
                        id="email"
                        type="email"
                        placeholder="alex@careerpilot.ai"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="form-input"
                      />
                      {formData.email && isEmailValid && (
                        <CheckCircle2 className="valid-icon" size={16} />
                      )}
                    </div>
                    {errors.email && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Password */}
                  <div className="input-group">
                    <div className="label-row">
                      <label htmlFor="password" className="input-label">Password</label>
                      {activeTab === 'login' && (
                        <button
                          type="button"
                          className="forgot-link"
                          onClick={() => setIsForgotModalOpen(true)}
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className={`input-wrapper ${errors.password ? 'input-error' : ''}`}>
                      <Lock className="input-icon" size={18} />
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••••••"
                        value={formData.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        className="form-input"
                      />
                      <button
                        type="button"
                        className="password-toggle-btn"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.password}
                      </span>
                    )}

                    {/* Password Strength Meter (Sign Up tab) */}
                    {activeTab === 'signup' && formData.password && (
                      <div className="password-strength-box">
                        <div className="strength-header">
                          <span>Password Strength:</span>
                          <strong style={{ color: passwordStrength.color }}>
                            {passwordStrength.label}
                          </strong>
                        </div>
                        <div className="strength-track">
                          <div
                            className="strength-bar"
                            style={{
                              width: `${passwordStrength.score}%`,
                              backgroundColor: passwordStrength.color,
                            }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Remember me & terms */}
                  <div className="form-checkbox-row">
                    <label className="checkbox-container">
                      <input
                        type="checkbox"
                        checked={formData.rememberMe}
                        onChange={(e) => handleChange('rememberMe', e.target.checked)}
                      />
                      <span className="checkmark"></span>
                      <span className="checkbox-text">
                        {activeTab === 'login' ? 'Keep me logged in for 30 days' : 'I agree to Terms & Privacy Policy'}
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn-primary full-width submit-btn"
                    disabled={isSubmitting || socialLoading !== null}
                  >
                    {isSubmitting ? (
                      <div className="button-loading">
                        <span className="spinner-loader"></span>
                        <span>Authenticating with Firebase...</span>
                      </div>
                    ) : (
                      <>
                        <span>{activeTab === 'login' ? 'Sign In with Firebase' : 'Create Account'}</span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="auth-footer">
                <p>
                  {activeTab === 'login' ? "Don't have an account? " : "Already have an account? "}
                  <button
                    type="button"
                    className="inline-toggle-link"
                    onClick={() => {
                      setActiveTab(activeTab === 'login' ? 'signup' : 'login')
                      setErrors({})
                      setAuthError('')
                      setSuccessMessage('')
                    }}
                  >
                    {activeTab === 'login' ? 'Sign up free' : 'Sign in'}
                  </button>
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Interactive Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
      />
    </div>
  )
}
