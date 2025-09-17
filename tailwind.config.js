/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        "poppins-regular": "poppins_regular",
        "poppins-light": "poppins_light",
        "poppins-medium": "poppins_medium",
        "poppins-semibold": "poppins_semibold",
        "poppins-bold": "poppins_bold",
      },
    },
  },
  plugins: [],
};
