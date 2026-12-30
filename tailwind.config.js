module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    fontSize: {
      xs: ['var(--fs-label)', '1.6'], sm: ['var(--fs-label)', '1.6'], base: ['var(--fs-body)', '1.65'], lg: ['1.25rem', '1.5'], xl: ['1.375rem', '1.4'],
      '2xl': ['1.625rem', '1.2'], '3xl': ['2rem', '1.15'], '4xl': ['var(--fs-h2)', '1.2'], '5xl': ['var(--fs-h1)', '1.12'],
    },
    extend: {
      colors: {
        blue: 'var(--blue)', cta: 'var(--cta)', navy: 'var(--navy)', aqua: 'var(--teal)', teal: 'var(--teal)', cyan: 'var(--cyan)', ice: 'var(--ice)', ink: 'var(--ink)', coral: 'var(--danger)',
        ripple: '#ffffff',
      },
      fontFamily: { serif: ['var(--display)'], sans: ['var(--sans)'], mono: ['var(--sans)'] },
      maxWidth: { '6xl': '1200px' },
    },
  },
};
