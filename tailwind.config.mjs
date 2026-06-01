/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue,svelte}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1B3A5B",
          dark: "#142C45",
          light: "#264F77",
        },
        accent: {
          DEFAULT: "#F47B20",
          dark: "#D66A18",
          hover: "#E06A12",
          light: "#FF9444",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F7F9FB",
        },
        ink: "#1A1F24",
        charcoal: "#1A1F24",
        steel: "#CBD5E1",
      },
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        inter: ['"Inter"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
