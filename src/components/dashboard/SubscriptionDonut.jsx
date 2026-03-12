import React from 'react'
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { subscriptionData } from '../../data/dummyData'

const RADIAN = Math.PI / 180
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const r = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + r * Math.cos(-midAngle * RADIAN)
    const y = cy + r * Math.sin(-midAngle * RADIAN)
    return (
        <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    )
}

export default function SubscriptionDonut() {
    return (
        <ResponsiveContainer width="100%" height={240}>
            <PieChart>
                <Pie
                    data={subscriptionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    labelLine={false}
                    label={renderLabel}
                >
                    {subscriptionData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{ background: '#16213e', border: '1px solid #2a2a45', borderRadius: 12, fontSize: 12, color: '#e8e6f0' }}
                    formatter={(v, name) => [v.toLocaleString(), name]}
                />
                <Legend
                    formatter={(value) => <span style={{ fontSize: 11, color: '#9090b0' }}>{value}</span>}
                />
            </PieChart>
        </ResponsiveContainer>
    )
}
