/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cream: {
                    50: '#fdfbf7',
                    100: '#f8f5f0',
                    200: '#e8e3dc',
                    300: '#d4ccc2',
                },
                accent: {
                    DEFAULT: '#6c63ff',
                    light: '#8b85ff',
                    dark: '#4c44cc',
                },
                risk: {
                    high: '#ff6b6b',
                    medium: '#f4a261',
                    low: '#2a9d8f',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'float-delayed': 'float 8s ease-in-out 2s infinite',
                'pulse-slow': 'pulse 4s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                    '50%': { transform: 'translateY(-20px) rotate(5deg)' },
                }
            }
        },
    },
    plugins: [],
}
