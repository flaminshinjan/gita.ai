import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#FAF9F6',
          secondary: '#F3F2EE',
          card: '#FFFFFF',
        },
        text: {
          primary: '#1C1C1C',
          secondary: '#5E5E5E',
          muted: '#8A8A8A',
        },
        accent: {
          primary: '#C47A2C',
          subtle: '#EAD9C6',
        },
        border: {
          light: '#E6E4DF',
          focus: '#C47A2C',
        },
        status: {
          verified: '#2E7D32',
          conceptual: '#B26A00',
          warning: '#B00020',
        },
      },
      fontFamily: {
        serif: ['Source Serif 4', 'Merriweather', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'h1': ['20px', { lineHeight: '28px', fontWeight: '500' }],
        'label': ['12px', { lineHeight: '16px', fontWeight: '500', letterSpacing: '0.04em' }],
        'body': ['16px', { lineHeight: '28px', fontWeight: '400' }],
        'secondary': ['14px', { lineHeight: '24px' }],
        'ui': ['13px', { lineHeight: '20px', fontWeight: '500' }],
      },
      spacing: {
        'micro': '4px',
        'tight': '8px',
        'compact': '12px',
        'default': '16px',
        'section': '24px',
        'major': '32px',
        'screen': '48px',
      },
      borderRadius: {
        'card': '16px',
        'message': '12px',
      },
    },
  },
  plugins: [],
};

export default config;
