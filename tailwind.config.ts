import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Use 8px grid for spacing
      spacing: {
        "1": "0.25rem", // 4px
        "2": "0.5rem",  // 8px
        "3": "0.75rem", // 12px
        "4": "1rem",    // 16px
        "5": "1.25rem", // 20px
        "6": "1.5rem",  // 24px
        "7": "1.75rem", // 28px
        "8": "2rem",    // 32px
        "9": "2.25rem", // 36px
        "10": "2.5rem", // 40px
        "12": "3rem",   // 48px
        "14": "3.5rem", // 56px
        "16": "4rem",   // 64px
        "20": "5rem",   // 80px
        "24": "6rem",   // 96px
        "28": "7rem",   // 112px
        "32": "8rem",   // 128px
        "36": "9rem",   // 144px
        "40": "10rem",  // 160px
        "44": "11rem",  // 176px
        "48": "12rem",  // 192px
        "52": "13rem",  // 208px
        "56": "14rem",  // 224px
        "60": "15rem",  // 240px
        "64": "16rem",  // 256px
        "72": "18rem",  // 288px
        "80": "20rem",  // 320px
        "96": "24rem",  // 384px
      },
      // Extend border radius
      borderRadius: {
        "xs": "0.125rem", // 2px
        "sm": "0.25rem",  // 4px
        "md": "0.375rem", // 6px
        "lg": "0.5rem",   // 8px
        "xl": "0.75rem",  // 12px
        "2xl": "1rem",    // 16px
        "3xl": "1.5rem",  // 24px
        "full": "9999px",
      },
      // Extend box shadow for depth
      boxShadow: {
        sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px 0 rgb(0 0 0 / 0.06)",
        md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -1px rgb(0 0 0 / 0.06)",
        lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.08)",
        xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 10px 10px -5px rgb(0 0 0 / 0.08)",
        "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.15)",
        inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
        none: "0 0 #0000",
      },
      // Extend transition duration and ease
      transitionDuration: {
        150: "150ms",
        200: "200ms",
        250: "250ms",
        300: "300ms",
        350: "350ms",
        400: "400ms",
        500: "500ms",
        600: "600ms",
        700: "700ms",
        800: "800ms",
        900: "900ms",
        1000: "1000ms",
      },
      transitionTimingFunction: {
        "in-expo": "cubic-bezier(0.7, 0, 0.9, 1)",
        "out-expo": "cubic-bezier(0.16, 0.84, 0.44, 1)",
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
        "in-back": "cubic-bezier(0.6, -0.28, 0.735, 0.045)",
        "out-back": "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        "in-out-back": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
    },
  },
  plugins: [],
} satisfies Config;