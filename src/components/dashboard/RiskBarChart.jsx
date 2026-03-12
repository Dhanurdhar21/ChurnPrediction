import React from 'react'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { riskDistributionData } from '../../data/dummyData'

export default function RiskBarChart() {
    return (
        <ResponsiveContainer width="100%" height={240}>
            <BarChart data={riskDistributionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#2a2a45" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#9090b0' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9090b0' }} axisLine={false} tickLine={false} />
                <Tooltip
                    contentStyle={{ background: '#16213e', border: '1px solid #2a2a45', borderRadius: 12, fontSize: 12, color: '#e8e6f0' }}
                    formatter={(v) => [v.toLocaleString(), 'Customers']}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={60}>
                    {riskDistributionData.map((entry, i) => (
                        <Cell key={i} fill={entry.fill} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    )
}
