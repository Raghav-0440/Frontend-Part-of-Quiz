/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#f4fcff',
        panel: '#e6f3fc',
        primary: '#1f4f6b',
        accent: '#8fd8f4',
        muted: '#7d8da1',
        'option-bg': '#eef9ff',
        'progress-track': '#d6e5ef',
        'progress-fill': '#173b4b',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 50px rgba(24, 81, 116, 0.16)',
        pill: '0 10px 26px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        '4xl': '32px',
      },
    },
  },
  plugins: [],
}

