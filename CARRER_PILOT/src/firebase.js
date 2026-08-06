import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth'

// Web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBSfC_QJnnnSYSJq9MN0q4buDMmPDh3iEg",
  authDomain: "careerpilot96.firebaseapp.com",
  projectId: "careerpilot96",
  storageBucket: "careerpilot96.firebasestorage.app",
  messagingSenderId: "843829697692",
  appId: "1:843829697692:web:b98229c5ff4367c8afe159",
  measurementId: "G-KGWTR5Z3K9"
}

// Initialize Firebase App
const app = initializeApp(firebaseConfig)

// Initialize Firebase Authentication
export const auth = getAuth(app)

// OAuth Providers
export const googleProvider = new GoogleAuthProvider()
export const githubProvider = new GithubAuthProvider()

// Analytics safe async init (prevents ad-blocker / privacy extension crashes)
export let analytics = null
if (typeof window !== 'undefined') {
  import('firebase/analytics')
    .then(({ getAnalytics, isSupported }) => {
      isSupported()
        .then((supported) => {
          if (supported) {
            analytics = getAnalytics(app)
          }
        })
        .catch(() => {})
    })
    .catch(() => {})
}

export default app
