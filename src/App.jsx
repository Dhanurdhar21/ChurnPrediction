import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import { AuthProvider, useAuth } from './context/AuthContext'

function ProtectedRoute({ children }) {
    const { currentUser, loading } = useAuth()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0f0f18' }}>
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: '#8b85ff' }}></div>
            </div>
        )
    }

    if (!currentUser) {
        return <Navigate to="/login" replace />
    }
    return children
}

export default function App() {
    return (
        <AuthProvider>
            <Router>
                <AnimatePresence mode="wait">
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <DashboardPage tab="dashboard" />
                            </ProtectedRoute>
                        } />
                        <Route path="/dashboard/predict" element={
                            <ProtectedRoute>
                                <DashboardPage tab="predict" />
                            </ProtectedRoute>
                        } />
                        <Route path="/dashboard/upload" element={
                            <ProtectedRoute>
                                <DashboardPage tab="upload" />
                            </ProtectedRoute>
                        } />
                        <Route path="/dashboard/reports" element={
                            <ProtectedRoute>
                                <DashboardPage tab="reports" />
                            </ProtectedRoute>
                        } />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </AnimatePresence>
            </Router>
        </AuthProvider>
    )
}
