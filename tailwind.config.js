/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./_includes/**/*.{html,js}",
    "./_layouts/**/*.{html,js}",
    "./_posts/**/*.{html,md}",
    "./projects/**/*.{html,md,txt}",
    "./blog/**/*.{html,md}",
    "./*.{html,md}"
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#064E3B",
        "on-primary": "#FFFFFF",
        "secondary": "#10B981",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#D1FAE5",
        "on-secondary-container": "#064E3B",
        "surface": "#FAF9F8",
        "surface-bright": "#FFFFFF",
        "surface-dim": "#D1FAE5",
        "surface-primary": "#FFFFFF",
        "surface-secondary": "#F1F5F9",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#F8FAFC",
        "surface-container": "#F1F5F9",
        "surface-container-high": "#D1FAE5",
        "surface-container-highest": "#A7F3D0",
        "on-surface": "#064E3B",
        "on-surface-variant": "#047857",
        "text-muted": "#059669",
        "border-subtle": "#D1FAE5",
        "outline": "#6EE7B7",
        "outline-variant": "#A7F3D0",
        "error": "#BA1A1A",
        "error-container": "#FFDAD6",
        "on-error": "#FFFFFF"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        full: "9999px"
      },
      maxWidth: {
        "container-max": "1200px"
      },
      padding: {
        "margin-desktop": "48px",
        "margin-mobile": "16px"
      },
      spacing: {
        "margin-desktop": "48px",
        "container-max": "1200px",
        gutter: "24px",
        "sidebar-width": "240px",
        unit: "4px",
        "margin-mobile": "16px"
      },
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        "body-lg": ["Geist", "sans-serif"],
        mono: ["Geist Mono", "Geist", "monospace"],
        h3: ["Geist", "sans-serif"],
        "body-md": ["Geist", "sans-serif"],
        h2: ["Geist", "sans-serif"],
        "label-sm": ["Geist", "sans-serif"],
        "h1-mobile": ["Geist", "sans-serif"],
        h1: ["Geist", "sans-serif"],
        "label-md": ["Geist", "sans-serif"]
      },
      fontSize: {
        "body-lg": ["17px", { lineHeight: "1.6", fontWeight: "400" }],
        mono: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        h3: ["24px", { lineHeight: "1.4", letterSpacing: "-0.01em", fontWeight: "600" }],
        "body-md": ["15px", { lineHeight: "1.6", fontWeight: "400" }],
        h2: ["30px", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "500" }],
        "h1-mobile": ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        h1: ["40px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
        "label-md": ["14px", { lineHeight: "1.2", fontWeight: "500" }]
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.08)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        gradientFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-down': 'fadeInDown 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'gradient-flow': 'gradientFlow 8s ease infinite'
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(15, 23, 42, 0.05)',
        'glass-hover': '0 20px 40px -15px rgba(16, 185, 129, 0.15)',
        'glow-sm': '0 0 15px -3px rgba(16, 185, 129, 0.3)',
        'glow-md': '0 0 25px -5px rgba(16, 185, 129, 0.4)'
      }
    }
  },
  plugins: []
};
