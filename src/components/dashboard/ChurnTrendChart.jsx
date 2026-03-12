import React from 'react'
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer,
} from 'recharts'
import { monthlyChurnData12, monthlyChurnData6 } from '../../data/dummyData'

export default function ChurnTrendChart({ period }) {
    const data = period === '6m' ? monthlyChurnData6 : monthlyChurnData12

    return (
        <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#2a2a45" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9090b0' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9090b0' }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                    contentStyle={{ background: '#16213e', border: '1px solid #2a2a45', borderRadius: 12, fontSize: 12, color: '#e8e6f0' }}
                    formatter={(v) => [`${v}%`, 'Churn Rate']}
                />
                <Line
                    type="monotone"
                    dataKey="churnRate"
                    stroke="#6c63ff"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#6c63ff', strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: '#8b85ff' }}
                />
            </LineChart>
        </ResponsiveContainer>
    )
}
