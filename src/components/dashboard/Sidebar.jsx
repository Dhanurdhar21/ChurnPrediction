import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    FiHome, FiActivity, FiUpload, FiFileText,
    FiLogOut, FiMenu, FiX,
} from 'react-icons/fi'
import { BsGear } from 'react-icons/bs'
import { useAuth } from '../../context/AuthContext'

const NAV_ITEMS = [
    { icon: FiHome, label: 'Dashboard', path: '/dashboard' },
    { icon: FiActivity, label: 'Predict Churn', path: '/dashboard/predict' },
    { icon: FiUpload, label: 'Upload Dataset', path: '/dashboard/upload' },
    { icon: FiFileText, label: 'Reports', path: '/dashboard/reports' },
]

export default function Sidebar({ activeTab, setActiveTab }) {
    const navigate = useNavigate()
    const location = useLocation()
    const { logout } = useAuth()
    const [mobileOpen, setMobileOpen] = useState(false)

    const handleLogout = async () => {
        try {
            await logout()
            navigate('/')
        } catch (error) {
            console.error('Logout error:', error)
        }
    }

    const handleNavClick = (path, label) => {
        navigate(path)
        setActiveTab(label)
        setMobileOpen(false)
    }

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-2.5 px-5 pt-6 pb-8">
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #6c63ff, #8b85ff)' }}
                >
                    <BsGear size={18} color="white" />
                </div>
                <div>
                    <p className="text-sm font-bold leading-tight" style={{ color: '#e8e6f0' }}>ChurnIQ</p>
                    <p className="text-xs" style={{ color: '#9090b0' }}>Analytics Platform</p>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 space-y-1">
                {NAV_ITEMS.map(({ icon: Icon, label, path }) => (
                    <motion.button
                        key={label}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleNavClick(path, label)}
                        className={`sidebar-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left ${activeTab === label ? 'active' : ''}`}
                        style={{ color: activeTab === label ? '#8b85ff' : '#9090b0' }}
                    >
                        <Icon size={18} />
                        {label}
                    </motion.button>
                ))}
            </nav>

            {/* Logout */}
            <div className="px-3 pb-6">
                <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleLogout}
                    className="sidebar-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium"
                    style={{ color: '#ff6b6b' }}
                >
                    <FiLogOut size={18} />
                    Logout
                </motion.button>
            </div>
        </div>
    )

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                className="hidden md:flex flex-col w-60 flex-shrink-0 h-screen sticky top-0"
                style={{ background: '#0d0d1a', borderRight: '1px solid #2a2a45' }}
            >
                <SidebarContent />
            </aside>

            {/* Mobile toggle */}
            <button
                className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-xl shadow-md"
                style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                onClick={() => setMobileOpen(v => !v)}
            >
                {mobileOpen ? <FiX size={20} color="#8b85ff" /> : <FiMenu size={20} color="#8b85ff" />}
            </button>

            {/* Mobile Sidebar */}
            {mobileOpen && (
                <>
                    <div
                        className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-60"
                        onClick={() => setMobileOpen(false)}
                    />
                    <motion.aside
                        initial={{ x: -240 }}
                        animate={{ x: 0 }}
                        exit={{ x: -240 }}
                        className="md:hidden fixed left-0 top-0 z-50 w-60 h-screen flex flex-col"
                        style={{ background: '#0d0d1a', borderRight: '1px solid #2a2a45' }}
                    >
                        <SidebarContent />
                    </motion.aside>
                </>
            )}
        </>
    )
}
