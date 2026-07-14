/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#d21f3c',        // crimson — Courage
        'primary-dark': '#a3162e',
        'primary-light': '#e8465c',
        accent: '#e3b23c',         // gold — Strength
        'accent-dark': '#c8971f',
        steel: '#2f57b0',          // blue — Freedom
        'steel-light': '#4b78d6',
        background: '#0a0e17',     // deep navy-black
        surface: '#111725',
        'surface-2': '#161d2e',
        ink: '#f4f2ec',            // warm off-white
        muted: '#93a0bb',
        divider: '#232b3d',
        deep: '#05070d',
      },
      fontFamily: {
        display: ['"Oswald"', 'system-ui', 'sans-serif'],
        impact: ['"Anton"', 'Impact', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
      },
    },
  },
  plugins: [],
}
