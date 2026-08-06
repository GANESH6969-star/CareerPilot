import { useState } from 'react'
import { Mail, ArrowRight, CheckCircle2, X, Lock } from 'lucide-react'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../firebase'

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [error, setError] = useState('')

  if (!isOpen) return null

  const validateEmail = (val) => {
    return /\S+@\S+\.\S+/.test(val)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) {
      setError('Please enter your email address')
      return
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    setError('')
    setIsSubmitting(true)
    
    try {
      await sendPasswordResetEmail(auth, email)
      setIsSent(true)
    } catch (err) {
      let msg = 'Failed to send password reset email. Please try again.'
      if (err.code === 'auth/user-not-found') {
        msg = 'No user account found with this email address.'
      } else if (err.code === 'auth/invalid-email') {
        msg = 'Invalid email address format.'
      } else if (err.message) {
        msg = err.message
      }
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetModal = () => {
    setEmail('')
    setIsSent(false)
    setError('')
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleResetModal}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={handleResetModal} aria-label="Close modal">
          <X size={18} />
        </button>

        {!isSent ? (
          <>
            <div className="modal-icon-badge">
              <Lock size={24} className="icon-glow" />
            </div>
            
            <h3 className="modal-title">Reset your password</h3>
            <p className="modal-description">
              Enter the email address associated with your account and we&apos;ll send you a link to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="input-group">
                <label htmlFor="reset-email" className="input-label">Email address</label>
                <div className={`input-wrapper ${error ? 'input-error' : ''}`}>
                  <Mail className="input-icon" size={18} />
                  <input
                    id="reset-email"
                    type="email"
                    placeholder="alex@careerpilot.ai"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>
                {error && <span className="error-text">{error}</span>}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleResetModal}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="spinner-loader"></span>
                  ) : (
                    <>
                      <span>Send Reset Link</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="modal-success-state">
            <div className="success-icon-badge">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="modal-title">Check your inbox</h3>
            <p className="modal-description">
              We have sent a password reset link to <strong className="text-highlight">{email}</strong>.
            </p>
            <button
              type="button"
              className="btn-primary full-width"
              onClick={handleResetModal}
            >
              Back to Sign In
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
