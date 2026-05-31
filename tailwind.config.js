
/** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       colors: {
//         primary: "var(--primary)",
//         secondary: "var(--secondary)",
//       },
//       borderRadius: {
//         custom: "var(--radius)",
//       },
//       boxShadow: {
//         custom: "var(--shadow)",
//       },
//     },
//   },
//   plugins: [],
// };


/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 👈 THIS IS IMPORTANT

  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        secondary: "var(--secondary)",
      },
      borderRadius: {
        custom: "var(--radius)",
      },
      boxShadow: {
        custom: "var(--shadow)",
      },
    },
  },

  plugins: [],
};
