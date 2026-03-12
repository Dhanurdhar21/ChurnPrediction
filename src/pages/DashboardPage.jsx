import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/dashboard/Sidebar'
import Header from '../components/dashboard/Header'
import KPICards from '../components/dashboard/KPICards'
import ChurnTrendChart from '../components/dashboard/ChurnTrendChart'
import RiskBarChart from '../components/dashboard/RiskBarChart'
import SubscriptionDonut from '../components/dashboard/SubscriptionDonut'
import RetentionAreaChart from '../components/dashboard/RetentionAreaChart'
import ChurnHeatmap from '../components/dashboard/ChurnHeatmap'
import ChurnRiskRing from '../components/dashboard/ChurnRiskRing'
import AIInsightBox from '../components/dashboard/AIInsightBox'
import PredictionsTable from '../components/dashboard/PredictionsTable'
import PredictChurnPage from '../components/dashboard/PredictChurnPage'
import ReportsPage from '../components/dashboard/ReportsPage'

import { useAuth } from '../context/AuthContext'
import { getUserDataset, saveUserDataset } from '../utils/firestore'
import { FiPlus, FiUploadCloud } from 'react-icons/fi'

function ChartCard({ title, subtitle, children, className = '' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className={`chart-card rounded-2xl p-5 shadow-sm ${className}`}
            style={{ background: '#16213e', border: '1px solid #2a2a45' }}
        >
            {(title || subtitle) && (
                <div className="mb-4">
                    {title && <p className="text-sm font-semibold" style={{ color: '#e8e6f0' }}>{title}</p>}
                    {subtitle && <p className="text-xs mt-0.5" style={{ color: '#9090b0' }}>{subtitle}</p>}
                </div>
            )}
            {children}
        </motion.div>
    )
}

function PeriodToggle({ period, setPeriod }) {
    return (
        <div
            className="flex items-center p-1 rounded-xl gap-1"
            style={{ background: '#1a1a2e' }}
        >
            {['6m', '12m'].map(p => (
                <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                        background: period === p ? '#16213e' : 'transparent',
                        color: period === p ? '#8b85ff' : '#9090b0',
                        boxShadow: period === p ? '0 1px 4px rgba(0,0,0,0.3)' : 'none',
                    }}
                >
                    {p === '6m' ? 'Last 6 Months' : 'Last 12 Months'}
                </button>
            ))}
        </div>
    )
}

export default function DashboardPage({ tab = 'dashboard' }) {
    const { currentUser } = useAuth()
    const navigate = useNavigate()

    // Map URL tab names to display names
    const tabMap = {
        'dashboard': 'Dashboard',
        'predict': 'Predict Churn',
        'upload': 'Upload Dataset',
        'reports': 'Reports'
    }

    const [activeTab, setActiveTab] = useState(tabMap[tab] || 'Dashboard')
    const [period, setPeriod] = useState('12m')

    // Dataset State - start as null (not loading) so dashboard renders immediately
    const [dataset, setDataset] = useState(null)
    const [loadingData, setLoadingData] = useState(false)

    // Update activeTab when tab prop changes
    useEffect(() => {
        setActiveTab(tabMap[tab] || 'Dashboard')
    }, [tab])

    useEffect(() => {
        async function fetchUserSpace() {
            if (!currentUser) return;
            try {
                setLoadingData(true)
                const data = await getUserDataset(currentUser.uid)
                setDataset(data)
            } catch (error) {
                console.error("Error fetching dataset:", error)
            } finally {
                setLoadingData(false)
            }
        }
        fetchUserSpace()
    }, [currentUser])

    const handleFileUpload = async (file) => {
        if (!currentUser) return;

        // Validate file
        const validTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
        if (!validTypes.includes(file.type)) {
            alert('Please upload a CSV or Excel file')
            return
        }

        if (file.size > 50 * 1024 * 1024) { // 50MB limit
            alert('File size must be less than 50MB')
            return
        }

        setLoadingData(true)
        try {
            // Parse file to count rows
            const text = await file.text()
            const rows = text.split('\n').length - 1 // Subtract header

            const uploadData = {
                uploadedAt: new Date().toISOString(),
                fileName: file.name,
                fileSize: file.size,
                rows: Math.max(rows, 0),
                status: 'processed'
            }

            await saveUserDataset(currentUser.uid, uploadData)
            setDataset(uploadData)
            navigate('/dashboard', { replace: true })
        } catch (error) {
            console.error("Error uploading dataset:", error)
            alert('Error uploading file. Please try again.')
        } finally {
            setLoadingData(false)
        }
    }

    const handleMockUpload = async () => {
        if (!currentUser) return;
        setLoadingData(true)
        try {
            const mockData = {
                uploadedAt: new Date().toISOString(),
                fileName: 'customer_data.csv',
                fileSize: 2456789,
                rows: 15420,
                status: 'processed'
            }
            await saveUserDataset(currentUser.uid, mockData)
            setDataset(mockData)
            navigate('/dashboard', { replace: true })
        } catch (error) {
            console.error("Error saving dataset:", error)
        } finally {
            setLoadingData(false)
        }
    }

    const renderEmptyState = () => (
        <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
            <div
                className="w-24 h-24 rounded-full flex items-center justify-center mb-6 cursor-pointer hover:scale-105 transition-transform"
                style={{ background: 'rgba(108,99,255,0.1)', border: '2px dashed #8b85ff' }}
                onClick={() => setActiveTab('Upload Dataset')}
            >
                <FiPlus size={48} color="#8b85ff" />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#e8e6f0' }}>Nothing to see here yet</h2>
            <p className="max-w-md text-sm mb-8" style={{ color: '#9090b0' }}>
                You haven't uploaded any customer data. Upload a dataset to unlock powerful churn predictions and insights.
            </p>
            <button
                onClick={() => setActiveTab('Upload Dataset')}
                className="gradient-btn px-6 py-3 rounded-xl text-white font-semibold flex items-center gap-2 shadow-lg"
            >
                <FiUploadCloud size={18} />
                Upload Dataset
            </button>
        </div>
    )

    const renderUploadView = () => {
        const handleDrop = (e) => {
            e.preventDefault()
            e.stopPropagation()
            const files = e.dataTransfer.files
            if (files.length > 0) {
                handleFileUpload(files[0])
            }
        }

        const handleDragOver = (e) => {
            e.preventDefault()
            e.stopPropagation()
        }

        return (
            <div className="max-w-3xl mx-auto py-8">
                <h1 className="text-2xl font-bold mb-2" style={{ color: '#e8e6f0' }}>Upload Dataset</h1>
                <p className="text-sm mb-8" style={{ color: '#9090b0' }}>Upload your customer data in CSV or Excel format to start tracking churn.</p>

                <div
                    className="border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer"
                    style={{ borderColor: '#2a2a45', background: 'rgba(22, 33, 62, 0.4)' }}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                >
                    <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ background: 'rgba(108,99,255,0.15)' }}>
                        <FiUploadCloud size={32} color="#8b85ff" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: '#e8e6f0' }}>Click or drag file to upload</h3>
                    <p className="text-sm mb-6" style={{ color: '#9090b0' }}>CSV, Excel format (max. 50MB)</p>

                    <div className="flex gap-3 justify-center">
                        <label className="gradient-btn px-8 py-3 rounded-xl text-white font-semibold cursor-pointer">
                            {loadingData ? 'Uploading...' : 'Select File'}
                            <input
                                type="file"
                                accept=".csv,.xlsx,.xls"
                                onChange={(e) => {
                                    if (e.target.files?.length > 0) {
                                        handleFileUpload(e.target.files[0])
                                    }
                                }}
                                disabled={loadingData}
                                className="hidden"
                            />
                        </label>
                        <button
                            onClick={handleMockUpload}
                            disabled={loadingData}
                            className="px-8 py-3 rounded-xl font-semibold transition-all"
                            style={{ background: 'rgba(108,99,255,0.2)', color: '#8b85ff' }}
                        >
                            {loadingData ? 'Uploading...' : 'Use Sample Data'}
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const renderDashboardOverview = () => {
        if (!dataset) {
            return renderEmptyState()
        }

        return (
            <>
                <div className="flex justify-end relative z-10">
                    <PeriodToggle period={period} setPeriod={setPeriod} />
                </div>
                {/* KPI Cards */}
                <section>
                    <KPICards />
                </section>
                {/* Row 1: Churn Trend + Risk Bar */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <ChartCard title="Monthly Churn Trend" subtitle="Churn rate percentage over time">
                        <ChurnTrendChart period={period} />
                    </ChartCard>
                    <ChartCard title="Risk Category Distribution" subtitle="Customer count by risk level">
                        <RiskBarChart />
                    </ChartCard>
                </section>
                {/* Row 2: Retention Area + Risk Ring */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2">
                        <ChartCard title="Customer Retention Trend" subtitle="Retained vs new customers over time">
                            <RetentionAreaChart period={period} />
                        </ChartCard>
                    </div>
                    <ChartCard title="" subtitle="">
                        <ChurnRiskRing value={18.2} />
                    </ChartCard>
                </section>
                {/* Row 3: Donut + AI Insights */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <ChartCard title="Subscription Type Breakdown" subtitle="Distribution across plan tiers">
                        <SubscriptionDonut />
                    </ChartCard>
                    <ChartCard title="" subtitle="">
                        <AIInsightBox />
                    </ChartCard>
                </section>
                {/* Row 4: Heatmap full-width */}
                <section>
                    <ChartCard title="Churn Probability Heatmap" subtitle="Churn likelihood by customer tenure and monthly charges">
                        <ChurnHeatmap />
                    </ChartCard>
                </section>
                {/* Row 5: Predictions Table */}
                <section>
                    <ChartCard title="Recent Predictions" subtitle="Latest churn predictions from the ML model">
                        <PredictionsTable />
                    </ChartCard>
                </section>
            </>
        )
    }

    const renderContent = () => {
        // Render content immediately — show inline loader only in the header
        switch (activeTab) {
            case 'Upload Dataset':
                return renderUploadView()
            case 'Dashboard':
                return renderDashboardOverview()
            case 'Predict Churn':
                return <PredictChurnPage dataset={dataset} />
            case 'Reports':
                return <ReportsPage dataset={dataset} />
            default:
                return renderDashboardOverview()
        }
    }

    return (
        <div className="flex min-h-screen" style={{ backgroundColor: '#0f0f18' }}>
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            {/* Main area */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 p-4 md:p-6 space-y-6 pb-12 relative">
                    {renderContent()}
                </main>
            </div>
        </div>
    )
}
