/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Custom SEED → TREE → FOREST colors
        seed: {
          DEFAULT: '#8B4513',
          light: '#D2691E',
          dark: '#5D3A1A'
        },
        sprout: {
          DEFAULT: '#90EE90',
          light: '#98FB98',
          dark: '#228B22'
        },
        tree: {
          DEFAULT: '#228B22',
          light: '#32CD32',
          dark: '#006400',
          bark: '#8B4513'
        },
        forest: {
          DEFAULT: '#013220',
          light: '#2E8B57',
          dark: '#001a10'
        },
        bloom: {
          DEFAULT: '#FF69B4',
          light: '#FFB6C1',
          dark: '#C71585'
        },
        fruit: {
          gold: '#FFD700',
          silver: '#C0C0C0',
          bronze: '#CD7F32'
        },
        season: {
          spring: '#98FB98',
          summer: '#FFD700',
          monsoon: '#4682B4',
          autumn: '#FF8C00',
          winter: '#B0C4DE'
        }
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        glow: "0 0 20px rgba(34, 139, 34, 0.3)",
        'glow-pink': "0 0 20px rgba(255, 105, 180, 0.3)",
        'glow-gold': "0 0 20px rgba(255, 215, 0, 0.4)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "grow": {
          "0%": { transform: "scale(0.95)", opacity: "0.8" },
          "50%": { transform: "scale(1.02)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "sway": {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 5px rgba(34, 139, 34, 0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(34, 139, 34, 0.6)" },
        },
        "rain": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100vh)", opacity: "0" },
        },
        "sparkle": {
          "0%, 100%": { opacity: "0", transform: "scale(0)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        "wilt": {
          "0%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-5deg)" },
          "75%": { transform: "rotate(5deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        "bloom": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "50%": { transform: "scale(1.2)", opacity: "0.8" },
          "100%": { transform: "scale(1)", opacity: "1" },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "grow": "grow 0.5s ease-out",
        "sway": "sway 3s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "rain": "rain 1s linear infinite",
        "sparkle": "sparkle 2s ease-in-out infinite",
        "wilt": "wilt 2s ease-in-out",
        "bloom": "bloom 0.5s ease-out",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'sky-spring': 'linear-gradient(to bottom, #87CEEB, #E0F6FF)',
        'sky-summer': 'linear-gradient(to bottom, #FFD700, #FFA500)',
        'sky-autumn': 'linear-gradient(to bottom, #FF8C00, #FFD700)',
        'sky-winter': 'linear-gradient(to bottom, #B0C4DE, #F0F8FF)',
        'sky-night': 'linear-gradient(to bottom, #191970, #000080)',
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
}
