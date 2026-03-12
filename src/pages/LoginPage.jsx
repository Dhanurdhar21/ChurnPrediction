import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight,
    FiUser, FiChevronLeft,
} from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import { BsGithub } from 'react-icons/bs'
import { useAuth } from '../context/AuthContext'

function Spinner() {
    return (
        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
    )
}

export default function LoginPage() {
    const navigate = useNavigate()
    const { login, signup, loginWithGoogle, loginWithGithub, loginAsGuest, resetPassword, currentUser } = useAuth()
    const [mode, setMode] = useState('signin') // 'signin' | 'signup'
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPw, setShowPw] = useState(false)
    const [loading, setLoading] = useState(null) // 'email' | 'google' | 'github' | 'guest'
    const [touched, setTouched] = useState({ email: false, password: false })
    const [errorMsg, setErrorMsg] = useState('')
    const [infoMsg, setInfoMsg] = useState('')

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const passwordValid = password.length >= 6

    // Redirect if already logged in
    React.useEffect(() => {
        if (currentUser) {
            navigate('/dashboard', { replace: true })
        }
    }, [currentUser, navigate])

    const handleLogin = async (method) => {
        setErrorMsg('')
        setInfoMsg('')
        if (method === 'email') {
            setTouched({ email: true, password: true })
            if (!emailValid || !passwordValid) return
        }

        setLoading(method)
        try {
            if (method === 'google') {
                try {
                    await loginWithGoogle()
                } catch (err) {
                    // Handle redirect-specific errors
                    if (err.code === 'auth/configuration-not-found') {
                        setErrorMsg('Google authentication is not configured. Please use email or guest login.')
                    } else if (err.code === 'auth/account-exists-with-different-credential') {
                        setErrorMsg('An account already exists with the same email but a different sign-in method. Please sign in using that method first.')
                    } else {
                        const errorMessage = err.message ? err.message.replace('Firebase: ', '').replace('Error: ', '') : 'An error occurred during Google login.';
                        setErrorMsg(errorMessage)
                    }
                    setLoading(null)
                }
            } else if (method === 'github') {
                try {
                    await loginWithGithub()
                } catch (err) {
                    // Handle redirect-specific errors
                    if (err.code === 'auth/configuration-not-found') {
                        setErrorMsg('GitHub authentication is not configured. Please use email or guest login.')
                    } else if (err.code === 'auth/account-exists-with-different-credential') {
                        setErrorMsg('An account already exists with the same email but a different sign-in method. Please sign in using that method first.')
                    } else {
                        const errorMessage = err.message ? err.message.replace('Firebase: ', '').replace('Error: ', '') : 'An error occurred during GitHub login.';
                        setErrorMsg(errorMessage)
                    }
                    setLoading(null)
                }
            } else if (method === 'guest') {
                try {
                    await loginAsGuest()
                    // Auth state change will trigger redirect via useEffect
                } catch (err) {
                    const errorMessage = err.message ? err.message.replace('Firebase: ', '').replace('Error: ', '') : 'Guest login failed.';
                    setErrorMsg(errorMessage)
                    setLoading(null)
                }
            } else if (method === 'email') {
                try {
                    if (mode === 'signup') {
                        await signup(email, password)
                    } else {
                        await login(email, password)
                    }
                    // Auth state change will trigger redirect via useEffect
                } catch (err) {
                    const code = err?.code
                    const errorMessage =
                        code === 'auth/email-already-in-use'
                            ? 'This email is already in use. Try signing in instead.'
                            : code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential' || code === 'auth/invalid-login-credentials'
                                ? 'Invalid email or password.'
                                : code === 'auth/weak-password'
                                    ? 'Password is too weak. Please use at least 6 characters.'
                                    : (err.message ? err.message.replace('Firebase: ', '').replace('Error: ', '') : 'Login failed.')
                    setErrorMsg(errorMessage)
                    setLoading(null)
                }
            }
        } catch (err) {
            const errorMessage = err.message ? err.message.replace('Firebase: ', '').replace('Error: ', '') : 'An unexpected error occurred.';
            setErrorMsg(errorMessage)
            setLoading(null)
        }
    }

    const handleResetPassword = async () => {
        setErrorMsg('')
        setInfoMsg('')
        setTouched(t => ({ ...t, email: true }))
        if (!emailValid) return

        setLoading('email')
        try {
            await resetPassword(email)
            setInfoMsg('Password reset email sent. Please check your inbox (and spam folder).')
        } catch (err) {
            const code = err?.code
            const errorMessage =
                code === 'auth/user-not-found'
                    ? 'No account found with that email.'
                    : (err.message ? err.message.replace('Firebase: ', '').replace('Error: ', '') : 'Failed to send reset email.')
            setErrorMsg(errorMessage)
        } finally {
            setLoading(null)
        }
    }

    return (
        <div
            className="min-h-screen flex items-center justify-center px-4 py-12"
            style={{ backgroundColor: '#0f0f18' }}
        >
            {/* Back button */}
            <motion.button
                whileHover={{ x: -2 }}
                onClick={() => navigate('/')}
                className="absolute top-6 left-6 flex items-center gap-1 text-sm font-medium transition-all"
                style={{ color: '#8b85ff' }}
            >
                <FiChevronLeft size={18} /> Back
            </motion.button>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                {/* Card */}
                <div
                    className="rounded-3xl p-8 shadow-xl"
                    style={{
                        background: 'rgba(22, 33, 62, 0.9)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(108,99,255,0.2)',
                    }}
                >
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div
                            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4"
                            style={{ background: 'rgba(108,99,255,0.15)' }}
                        >
                            <FiUser size={26} color="#8b85ff" />
                        </div>
                        <h1 className="text-2xl font-bold mb-1" style={{ color: '#e8e6f0' }}>Welcome back</h1>
                        <p className="text-sm" style={{ color: '#9090b0' }}>Sign in to your ChurnIQ account</p>
                    </div>

                    {/* Social Login Buttons */}
                    <div className="flex gap-3 mb-6">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleLogin('google')}
                            disabled={!!loading}
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border transition-all"
                            style={{ borderColor: '#2a2a45', background: '#1a1a2e', color: '#e8e6f0' }}
                        >
                            {loading === 'google' ? <Spinner /> : <><FcGoogle size={18} /> Google</>}
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleLogin('github')}
                            disabled={!!loading}
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border transition-all"
                            style={{ borderColor: '#2a2a45', background: '#1a1a2e', color: '#e8e6f0' }}
                        >
                            {loading === 'github' ? <Spinner /> : <><BsGithub size={18} /> GitHub</>}
                        </motion.button>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-px" style={{ background: '#2a2a45' }} />
                        <span className="text-xs font-medium" style={{ color: '#9090b0' }}>or continue with email</span>
                        <div className="flex-1 h-px" style={{ background: '#2a2a45' }} />
                    </div>

                    {errorMsg && (
                        <div className="mb-4 p-3 rounded-xl text-sm" style={{ background: 'rgba(255,107,107,0.1)', color: '#ff6b6b', border: '1px solid rgba(255,107,107,0.2)' }}>
                            {errorMsg}
                        </div>
                    )}

                    {infoMsg && (
                        <div className="mb-4 p-3 rounded-xl text-sm" style={{ background: 'rgba(42,157,143,0.12)', color: '#9ff3e8', border: '1px solid rgba(42,157,143,0.25)' }}>
                            {infoMsg}
                        </div>
                    )}

                    {/* Email Field */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1.5" style={{ color: '#c8c6d8' }}>Email</label>
                        <div className="relative">
                            <FiMail
                                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                                size={16}
                                color={touched.email && !emailValid ? '#ff6b6b' : '#9090b0'}
                            />
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                onBlur={() => setTouched(t => ({ ...t, email: true }))}
                                placeholder="you@company.com"
                                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                                style={{
                                    background: '#0f0f18',
                                    border: `1.5px solid ${touched.email && !emailValid ? '#ff6b6b' : '#2a2a45'}`,
                                    color: '#e8e6f0',
                                }}
                            />
                        </div>
                        {touched.email && !emailValid && (
                            <p className="text-xs mt-1" style={{ color: '#ff6b6b' }}>Please enter a valid email</p>
                        )}
                    </div>

                    {/* Password Field */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-1.5" style={{ color: '#c8c6d8' }}>Password</label>
                        <div className="relative">
                            <FiLock
                                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                                size={16}
                                color={touched.password && !passwordValid ? '#ff6b6b' : '#9090b0'}
                            />
                            <input
                                type={showPw ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                onBlur={() => setTouched(t => ({ ...t, password: true }))}
                                placeholder="Min. 6 characters"
                                className="w-full pl-10 pr-11 py-3 rounded-xl text-sm outline-none transition-all"
                                style={{
                                    background: '#0f0f18',
                                    border: `1.5px solid ${touched.password && !passwordValid ? '#ff6b6b' : '#2a2a45'}`,
                                    color: '#e8e6f0',
                                }}
                            />
                            <button
                                type="button"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2"
                                onClick={() => setShowPw(v => !v)}
                                tabIndex={-1}
                            >
                                {showPw ? <FiEyeOff size={16} color="#9090b0" /> : <FiEye size={16} color="#9090b0" />}
                            </button>
                        </div>
                        {touched.password && !passwordValid && (
                            <p className="text-xs mt-1" style={{ color: '#ff6b6b' }}>Password must be at least 6 characters</p>
                        )}
                    </div>

                    {/* Sign In Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleLogin('email')}
                        disabled={!!loading}
                        className="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2"
                    >
                        {loading === 'email' ? (
                            <><Spinner /> Signing in...</>
                        ) : (
                            <>{mode === 'signup' ? 'Create Account' : 'Sign In'} <FiArrowRight size={16} /></>
                        )}
                    </motion.button>

                    <div className="mt-3 flex items-center justify-between">
                        <button
                            type="button"
                            onClick={handleResetPassword}
                            disabled={!!loading}
                            className="text-xs font-medium hover:underline"
                            style={{ color: '#9090b0' }}
                        >
                            Forgot password?
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setMode(m => (m === 'signin' ? 'signup' : 'signin'))
                                setErrorMsg('')
                                setInfoMsg('')
                            }}
                            disabled={!!loading}
                            className="text-xs font-semibold hover:underline"
                            style={{ color: '#8b85ff' }}
                        >
                            {mode === 'signin' ? 'Create an account' : 'I already have an account'}
                        </button>
                    </div>

                    {/* Guest */}
                    <div className="mt-4 text-center">
                        <button
                            onClick={() => handleLogin('guest')}
                            disabled={!!loading}
                            className="inline-flex items-center gap-1.5 text-sm font-medium transition-all hover:underline"
                            style={{ color: '#8b85ff' }}
                        >
                            {loading === 'guest' ? <Spinner /> : null}
                            Continue as Guest →
                        </button>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-xs mt-6" style={{ color: '#9090b0' }}>
                        By signing in, you agree to our{' '}
                        <span className="underline cursor-pointer" style={{ color: '#8b85ff' }}>Terms of Service</span>{' '}
                        and{' '}
                        <span className="underline cursor-pointer" style={{ color: '#8b85ff' }}>Privacy Policy</span>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
