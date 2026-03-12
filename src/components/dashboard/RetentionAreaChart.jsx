import React from 'react'
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { retentionData12, retentionData6 } from '../../data/dummyData'

export default function RetentionAreaChart({ period }) {
    const data = period === '6m' ? retentionData6 : retentionData12

    return (
        <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                    <linearGradient id="retainedGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2a9d8f" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2a9d8f" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6c63ff" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6c63ff" stopOpacity={0.02} />
                    </linearGradient>
                </defs>
                <CartesianGrid stroke="#2a2a45" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9090b0' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9090b0' }} axisLine={false} tickLine={false} />
                <Tooltip
                    contentStyle={{ background: '#16213e', border: '1px solid #2a2a45', borderRadius: 12, fontSize: 12, color: '#e8e6f0' }}
                    formatter={(v, n) => [v.toLocaleString(), n === 'retained' ? 'Retained' : 'New Customers']}
                />
                <Legend formatter={(v) => <span style={{ fontSize: 11, color: '#9090b0' }}>{v === 'retained' ? 'Retained' : 'New Customers'}</span>} />
                <Area type="monotone" dataKey="retained" stroke="#2a9d8f" strokeWidth={2} fill="url(#retainedGrad)" />
                <Area type="monotone" dataKey="newCustomers" stroke="#6c63ff" strokeWidth={2} fill="url(#newGrad)" />
            </AreaChart>
        </ResponsiveContainer>
    )
}
