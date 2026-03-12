import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiBell, FiSearch, FiChevronDown } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

export default function Header() {
    const [notifOpen, setNotifOpen] = useState(false)
    const { currentUser } = useAuth()

    // Fallback to name or email prefix
    const userName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User'
    const userInitial = userName.charAt(0).toUpperCase()

    const notifications = [
        { text: 'Churn rate spiked +8% this quarter', time: '2h ago', dot: '#ff6b6b' },
        { text: 'New batch prediction completed', time: '5h ago', dot: '#6c63ff' },
        { text: 'Model retrained successfully', time: '1d ago', dot: '#2a9d8f' },
    ]

    return (
        <header
            className="sticky top-0 z-30 flex items-center justify-between px-6 py-4"
            style={{
                background: 'rgba(13,13,26,0.9)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid #2a2a45',
            }}
        >
            {/* Welcome */}
            <div className="pl-10 md:pl-0">
                <h2 className="text-lg font-bold" style={{ color: '#e8e6f0' }}>Good morning, {userName} 👋</h2>
                <p className="text-xs" style={{ color: '#9090b0' }}>Here's what's happening with your customers today.</p>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-3">
                {/* Search */}
                <div
                    className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
                    style={{ background: '#16213e', border: '1px solid #2a2a45', color: '#9090b0' }}
                >
                    <FiSearch size={14} />
                    <span className="text-xs">Search...</span>
                </div>

                {/* Notification Bell */}
                <div className="relative">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setNotifOpen(v => !v)}
                        className="relative p-2.5 rounded-xl"
                        style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                    >
                        <FiBell size={18} color="#9090b0" />
                        <span
                            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                            style={{ background: '#ff6b6b' }}
                        />
                    </motion.button>

                    {notifOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className="absolute right-0 mt-2 w-72 rounded-2xl shadow-xl p-3 z-50"
                            style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                        >
                            <p className="text-xs font-semibold px-2 mb-2" style={{ color: '#e8e6f0' }}>Notifications</p>
                            {notifications.map((n, i) => (
                                <div key={i} className="flex items-start gap-3 px-2 py-2.5 rounded-xl cursor-pointer transition-all" style={{ hover: { background: '#1e1e30' } }}>
                                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: n.dot }} />
                                    <div>
                                        <p className="text-xs" style={{ color: '#c8c6d8' }}>{n.text}</p>
                                        <p className="text-xs mt-0.5" style={{ color: '#9090b0' }}>{n.time}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </div>

                {/* Avatar */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white"
                        style={{ background: 'linear-gradient(135deg, #6c63ff, #8b85ff)' }}
                    >
                        {userInitial}
                    </div>
                    <FiChevronDown size={14} color="#9090b0" className="hidden sm:block" />
                </div>
            </div>
        </header>
    )
}
