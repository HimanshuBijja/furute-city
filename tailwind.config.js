/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                police: {
                    navy: '#0B3C5D',
                    navyDark: '#072A43',
                    gold: '#C9A227',
                    goldLight: '#E5C048',
                    light: '#F8FAFC',
                    dark: '#0f172a',
                    red: '#D32F2F', // Official red
                    bg: '#F4F6F8', // Slightly grey bg for contrast against white cards
                    border: '#E0E0E0'
                }
            },
            fontFamily: {
                sans: ['Inter', 'Arial', 'sans-serif'],
                serif: ['Merriweather', 'Georgia', 'serif'], // For official headings if needed
            },
            boxShadow: {
                'gov': '0 2px 4px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)',
            }
        },
    },
    plugins: [],
}
