import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiCalendar, FiGrid, FiTrendingDown, FiUsers } from 'react-icons/fi'

export default function ReportsPage({ dataset }) {
    const [dateRange, setDateRange] = useState('last-30-days')
    const [generatingReport, setGeneratingReport] = useState(false)

    const reports = [
        {
            title: 'Churn Analysis Report',
            description: 'Comprehensive analysis of customer churn patterns and trends',
            icon: FiTrendingDown,
            date: 'Updated 2 hours ago',
            metrics: [
                { label: 'Total Churn', value: '2,340', change: '+8.2%' },
                { label: 'Churn Rate', value: '18.2%', change: '+2.1%' }
            ]
        },
        {
            title: 'Customer Segmentation Report',
            description: 'Detailed breakdown of customers by risk segments',
            icon: FiUsers,
            date: 'Updated 5 hours ago',
            metrics: [
                { label: 'High Risk', value: '1,240', change: '+5.2%' },
                { label: 'Medium Risk', value: '3,450', change: '-1.2%' }
            ]
        },
        {
            title: 'Performance Dashboard',
            description: 'KPI tracking and performance metrics summary',
            icon: FiGrid,
            date: 'Updated 1 hour ago',
            metrics: [
                { label: 'Retention Rate', value: '81.8%', change: '+1.5%' },
                { label: 'Avg Lifetime', value: '32 months', change: '+2.1%' }
            ]
        },
    ]

    const handleGenerateReport = async (reportTitle) => {
        setGeneratingReport(true)
        // Simulate report generation
        setTimeout(() => {
            alert(`${reportTitle} generated successfully! Ready to download.`)
            setGeneratingReport(false)
        }, 1500)
    }

    const handleDownloadReport = (reportTitle) => {
        // Simulate download
        alert(`Downloading ${reportTitle}...`)
    }

    if (!dataset) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
                <div
                    className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
                    style={{ background: 'rgba(108,99,255,0.1)', border: '2px dashed #8b85ff' }}
                >
                    <FiGrid size={48} color="#8b85ff" />
                </div>
                <h2 className="text-2xl font-bold mb-2" style={{ color: '#e8e6f0' }}>No Data Available</h2>
                <p style={{ color: '#9090b0' }}>Upload a dataset to generate reports</p>
            </div>
        )
    }

    return (
        <div className="max-w-6xl mx-auto py-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2" style={{ color: '#e8e6f0' }}>Reports</h1>
                <p className="text-sm mb-6" style={{ color: '#9090b0' }}>Generate and download comprehensive reports</p>

                {/* Filter Bar */}
                <div
                    className="flex items-center gap-3 px-4 py-3 rounded-xl w-fit"
                    style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                >
                    <FiCalendar size={16} color="#8b85ff" />
                    <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="text-sm outline-none"
                        style={{ background: 'transparent', color: '#e8e6f0' }}
                    >
                        <option value="last-7-days">Last 7 Days</option>
                        <option value="last-30-days">Last 30 Days</option>
                        <option value="last-90-days">Last 90 Days</option>
                        <option value="last-year">Last Year</option>
                    </select>
                </div>
            </div>

            {/* Reports Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reports.map((report, idx) => {
                    const Icon = report.icon
                    return (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="rounded-2xl p-6"
                            style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div
                                    className="p-3 rounded-xl"
                                    style={{ background: 'rgba(108,99,255,0.1)' }}
                                >
                                    <Icon size={24} color="#8b85ff" />
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="font-semibold mb-1" style={{ color: '#e8e6f0' }}>
                                {report.title}
                            </h3>
                            <p className="text-sm mb-4" style={{ color: '#9090b0' }}>
                                {report.description}
                            </p>

                            {/* Metrics */}
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                {report.metrics.map((metric, midx) => (
                                    <div key={midx}>
                                        <p className="text-xs" style={{ color: '#9090b0' }}>{metric.label}</p>
                                        <p className="text-lg font-bold" style={{ color: '#e8e6f0' }}>
                                            {metric.value}
                                        </p>
                                        <p className="text-xs mt-1" style={{ color: '#2a9d8f' }}>
                                            {metric.change}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Date */}
                            <p className="text-xs mb-4" style={{ color: '#9090b0' }}>
                                {report.date}
                            </p>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleGenerateReport(report.title)}
                                    disabled={generatingReport}
                                    className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
                                    style={{ background: 'rgba(108,99,255,0.2)', color: '#8b85ff' }}
                                >
                                    {generatingReport ? 'Generating...' : 'Generate'}
                                </button>
                                <button
                                    onClick={() => handleDownloadReport(report.title)}
                                    className="flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-all"
                                    style={{ background: '#16213e', border: '1px solid #2a2a45', color: '#9090b0' }}
                                >
                                    <FiDownload size={14} />
                                    Download
                                </button>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* Quick Stats Section */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 rounded-2xl p-6"
                style={{ background: '#16213e', border: '1px solid #2a2a45' }}
            >
                <h3 className="text-lg font-semibold mb-6" style={{ color: '#e8e6f0' }}>Report Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Reports Generated', value: '12' },
                        { label: 'Avg Generation Time', value: '2.3s' },
                        { label: 'Last Generated', value: '2 hrs ago' },
                        { label: 'Success Rate', value: '99.8%' },
                    ].map((stat, idx) => (
                        <div key={idx}>
                            <p className="text-xs mb-1" style={{ color: '#9090b0' }}>{stat.label}</p>
                            <p className="text-xl font-bold" style={{ color: '#8b85ff' }}>{stat.value}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}
