// ─── Monthly Churn Trend (Line Chart) ───────────────────────────────────────
export const monthlyChurnData12 = [
    { month: 'Jan', churnRate: 14.2, retained: 85.8 },
    { month: 'Feb', churnRate: 15.1, retained: 84.9 },
    { month: 'Mar', churnRate: 13.8, retained: 86.2 },
    { month: 'Apr', churnRate: 16.5, retained: 83.5 },
    { month: 'May', churnRate: 18.0, retained: 82.0 },
    { month: 'Jun', churnRate: 17.2, retained: 82.8 },
    { month: 'Jul', churnRate: 19.4, retained: 80.6 },
    { month: 'Aug', churnRate: 20.1, retained: 79.9 },
    { month: 'Sep', churnRate: 18.7, retained: 81.3 },
    { month: 'Oct', churnRate: 22.3, retained: 77.7 },
    { month: 'Nov', churnRate: 21.0, retained: 79.0 },
    { month: 'Dec', churnRate: 18.2, retained: 81.8 },
]

export const monthlyChurnData6 = monthlyChurnData12.slice(6)

// ─── Risk Category Distribution (Bar Chart) ──────────────────────────────────
export const riskDistributionData = [
    { category: 'Low Risk', count: 6820, fill: '#2a9d8f' },
    { category: 'Medium Risk', count: 3710, fill: '#f4a261' },
    { category: 'High Risk', count: 2310, fill: '#ff6b6b' },
]

// ─── Subscription Type (Donut Chart) ─────────────────────────────────────────
export const subscriptionData = [
    { name: 'Basic', value: 4200, color: '#a5b4fc' },
    { name: 'Standard', value: 5640, color: '#6c63ff' },
    { name: 'Premium', value: 3000, color: '#4c44cc' },
]

// ─── Customer Retention (Area Chart) ─────────────────────────────────────────
export const retentionData12 = [
    { month: 'Jan', retained: 11200, newCustomers: 820 },
    { month: 'Feb', retained: 11050, newCustomers: 760 },
    { month: 'Mar', retained: 11380, newCustomers: 890 },
    { month: 'Apr', retained: 10900, newCustomers: 710 },
    { month: 'May', retained: 10620, newCustomers: 650 },
    { month: 'Jun', retained: 10780, newCustomers: 720 },
    { month: 'Jul', retained: 10410, newCustomers: 580 },
    { month: 'Aug', retained: 10230, newCustomers: 540 },
    { month: 'Sep', retained: 10490, newCustomers: 620 },
    { month: 'Oct', retained: 9980, newCustomers: 490 },
    { month: 'Nov', retained: 10120, newCustomers: 530 },
    { month: 'Dec', retained: 10530, newCustomers: 690 },
]

export const retentionData6 = retentionData12.slice(6)

// ─── Heatmap: Churn Probability by Tenure vs Monthly Charges ─────────────────
export const heatmapData = {
    tenureBuckets: ['0–6m', '7–12m', '13–24m', '25–36m', '37–48m', '49–60m'],
    chargeBuckets: ['$0–20', '$21–40', '$41–60', '$61–80', '$81–100', '$101+'],
    // values[chargeIdx][tenureIdx] = churn probability (0–1)
    values: [
        [0.72, 0.58, 0.41, 0.30, 0.22, 0.15],
        [0.65, 0.52, 0.38, 0.28, 0.19, 0.13],
        [0.80, 0.68, 0.54, 0.42, 0.31, 0.22],
        [0.88, 0.75, 0.62, 0.50, 0.38, 0.28],
        [0.91, 0.82, 0.70, 0.57, 0.44, 0.34],
        [0.95, 0.87, 0.76, 0.64, 0.51, 0.40],
    ],
}

// ─── Recent Predictions Table ─────────────────────────────────────────────────
export const predictionsData = [
    { id: 1, name: 'Aisha Patel', probability: 87, risk: 'High', date: '2026-02-20' },
    { id: 2, name: 'Carlos Rivera', probability: 42, risk: 'Medium', date: '2026-02-20' },
    { id: 3, name: 'Mei Zhang', probability: 12, risk: 'Low', date: '2026-02-19' },
    { id: 4, name: 'James Okafor', probability: 91, risk: 'High', date: '2026-02-19' },
    { id: 5, name: 'Priya Sharma', probability: 35, risk: 'Medium', date: '2026-02-18' },
    { id: 6, name: 'Liam Chen', probability: 8, risk: 'Low', date: '2026-02-18' },
    { id: 7, name: 'Sofia Martínez', probability: 76, risk: 'High', date: '2026-02-17' },
    { id: 8, name: 'Ahmed Hassan', probability: 53, risk: 'Medium', date: '2026-02-17' },
    { id: 9, name: 'Yuki Tanaka', probability: 19, risk: 'Low', date: '2026-02-16' },
    { id: 10, name: 'Emma Thompson', probability: 83, risk: 'High', date: '2026-02-16' },
]

// ─── KPI Cards ────────────────────────────────────────────────────────────────
export const kpiData = [
    {
        id: 'total',
        label: 'Total Customers',
        value: '12,840',
        change: '+320',
        changeType: 'positive',
        icon: 'users',
        color: '#6c63ff',
        bgColor: 'rgba(108,99,255,0.08)',
    },
    {
        id: 'highrisk',
        label: 'High Risk Customers',
        value: '2,310',
        change: '+142',
        changeType: 'negative',
        icon: 'alert',
        color: '#ff6b6b',
        bgColor: 'rgba(255,107,107,0.08)',
    },
    {
        id: 'churnrate',
        label: 'Churn Rate',
        value: '18.2%',
        change: '+2.1%',
        changeType: 'negative',
        icon: 'trending-down',
        color: '#f4a261',
        bgColor: 'rgba(244,162,97,0.08)',
    },
    {
        id: 'accuracy',
        label: 'Model Accuracy',
        value: '94.7%',
        change: '+0.3%',
        changeType: 'positive',
        icon: 'cpu',
        color: '#2a9d8f',
        bgColor: 'rgba(42,157,143,0.08)',
    },
]
