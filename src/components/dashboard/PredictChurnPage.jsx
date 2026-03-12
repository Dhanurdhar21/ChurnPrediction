import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiAlertCircle } from 'react-icons/fi'

export default function PredictChurnPage({ dataset }) {
    const [formData, setFormData] = useState({
        tenure: '',
        monthlyCharges: '',
        totalCharges: '',
        contractLength: 'month-to-month',
        internetService: 'fiber',
        onlineBackup: 'no',
        techSupport: 'no',
        streamingTV: 'no',
    })

    const [prediction, setPrediction] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const simulatePrediction = () => {
        // Simulate ML prediction based on input
        const tenure = parseFloat(formData.tenure) || 0
        const monthlyCharges = parseFloat(formData.monthlyCharges) || 0
        
        // Simple scoring logic (in real app, this would call an ML model)
        let churnScore = 0.3
        
        if (tenure < 6) churnScore += 0.3
        if (monthlyCharges > 80) churnScore += 0.2
        if (formData.contractLength === 'month-to-month') churnScore += 0.15
        if (formData.techSupport === 'no') churnScore += 0.1
        
        churnScore = Math.min(churnScore, 0.99)
        return churnScore
    }

    const handlePredict = async (e) => {
        e.preventDefault()
        
        if (!formData.tenure || !formData.monthlyCharges || !formData.totalCharges) {
            alert('Please fill in all required fields')
            return
        }

        setLoading(true)
        // Simulate API call delay
        setTimeout(() => {
            const score = simulatePrediction()
            setPrediction({
                score: (score * 100).toFixed(1),
                risk: score > 0.7 ? 'High' : score > 0.4 ? 'Medium' : 'Low',
                factors: [
                    { label: 'Contract Type', value: formData.contractLength, impact: 'Medium' },
                    { label: 'Monthly Charges', value: `$${formData.monthlyCharges}`, impact: 'High' },
                    { label: 'Tech Support', value: formData.techSupport, impact: 'Medium' },
                    { label: 'Tenure (Months)', value: formData.tenure, impact: 'High' },
                ]
            })
            setLoading(false)
        }, 800)
    }

    if (!dataset) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
                <FiAlertCircle size={48} color="#ff6b6b" className="mb-4" />
                <h2 className="text-2xl font-bold mb-2" style={{ color: '#e8e6f0' }}>No Dataset Uploaded</h2>
                <p style={{ color: '#9090b0' }}>Please upload a dataset first to use the prediction feature.</p>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2" style={{ color: '#e8e6f0' }}>Churn Prediction</h1>
                <p className="text-sm" style={{ color: '#9090b0' }}>Enter customer details to predict churn probability</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form */}
                <div className="lg:col-span-1">
                    <motion.form
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handlePredict}
                        className="rounded-2xl p-6 space-y-4"
                        style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                    >
                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: '#c8c6d8' }}>
                                Tenure (months) *
                            </label>
                            <input
                                type="number"
                                name="tenure"
                                value={formData.tenure}
                                onChange={handleInputChange}
                                placeholder="e.g., 24"
                                className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                                style={{ background: '#0f0f18', border: '1px solid #2a2a45', color: '#e8e6f0' }}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: '#c8c6d8' }}>
                                Monthly Charges ($) *
                            </label>
                            <input
                                type="number"
                                name="monthlyCharges"
                                value={formData.monthlyCharges}
                                onChange={handleInputChange}
                                placeholder="e.g., 65.50"
                                step="0.01"
                                className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                                style={{ background: '#0f0f18', border: '1px solid #2a2a45', color: '#e8e6f0' }}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: '#c8c6d8' }}>
                                Total Charges ($) *
                            </label>
                            <input
                                type="number"
                                name="totalCharges"
                                value={formData.totalCharges}
                                onChange={handleInputChange}
                                placeholder="e.g., 1570.35"
                                step="0.01"
                                className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                                style={{ background: '#0f0f18', border: '1px solid #2a2a45', color: '#e8e6f0' }}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: '#c8c6d8' }}>
                                Contract Type
                            </label>
                            <select
                                name="contractLength"
                                value={formData.contractLength}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                                style={{ background: '#0f0f18', border: '1px solid #2a2a45', color: '#e8e6f0' }}
                            >
                                <option value="month-to-month">Month-to-Month</option>
                                <option value="one-year">One Year</option>
                                <option value="two-year">Two Year</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: '#c8c6d8' }}>
                                Tech Support
                            </label>
                            <select
                                name="techSupport"
                                value={formData.techSupport}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 rounded-xl text-sm outline-none"
                                style={{ background: '#0f0f18', border: '1px solid #2a2a45', color: '#e8e6f0' }}
                            >
                                <option value="no">No</option>
                                <option value="yes">Yes</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="gradient-btn w-full py-2.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 mt-6"
                        >
                            {loading ? 'Predicting...' : <>Predict <FiArrowRight size={14} /></>}
                        </button>
                    </motion.form>
                </div>

                {/* Prediction Result */}
                <div className="lg:col-span-2">
                    {prediction ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-2xl p-8 h-full"
                            style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                        >
                            <p className="text-xs font-semibold mb-4" style={{ color: '#9090b0' }}>PREDICTION RESULT</p>
                            
                            <div className="mb-8">
                                <div className="text-6xl font-bold" style={{ color: '#8b85ff' }}>
                                    {prediction.score}%
                                </div>
                                <p className="text-sm mt-2" style={{ color: '#9090b0' }}>Churn Probability</p>
                            </div>

                            <div className="mb-6">
                                <span className={`inline-block px-4 py-2 rounded-lg font-semibold text-sm ${
                                    prediction.risk === 'High' ? 'bg-red-500/20 text-red-400' :
                                    prediction.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                    'bg-green-500/20 text-green-400'
                                }`}>
                                    {prediction.risk} Risk
                                </span>
                            </div>

                            <div>
                                <p className="text-xs font-semibold mb-4" style={{ color: '#c8c6d8' }}>KEY FACTORS</p>
                                <div className="space-y-3">
                                    {prediction.factors.map((factor, idx) => (
                                        <div key={idx} className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm" style={{ color: '#e8e6f0' }}>{factor.label}</p>
                                                <p className="text-xs" style={{ color: '#9090b0' }}>{factor.value}</p>
                                            </div>
                                            <span className="text-xs font-semibold px-2 py-1 rounded-lg" 
                                                style={{ background: 'rgba(108,99,255,0.1)', color: '#8b85ff' }}>
                                                {factor.impact}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div
                            className="rounded-2xl p-8 h-full flex items-center justify-center"
                            style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                        >
                            <div className="text-center">
                                <p className="text-sm" style={{ color: '#9090b0' }}>Fill in the form and click "Predict"<br />to see churn probability</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
