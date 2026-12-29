/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,js}'
  ],
  safelist: [
    'hidden',
    'lg:invisible',
    'grid-cols-2',
    'sm:grid-cols-3',
    'lg:grid-cols-3',
    'lg:grid-cols-4',
    'lg:grid-cols-6',
    'xl:grid-cols-2',
    '2xl:table-cell',
    'lg:table-cell',
    'xl:table-cell',
    'table-row-selected',
    'is-active',
    'is-open',
    'is-target-pulse'
  ],
  theme: {
    extend: {}
  },
  plugins: []
};
