/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 8s linear infinite", // دوران بطيء
        "spin-medium": "spin 4s linear infinite", // دوران متوسط
        "spin-fast": "spin 2s linear infinite", // دوران سريع
      },
    },
  },
  plugins: [],
};
