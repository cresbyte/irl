/** @type {import('tailwindcss').Config} */
export const content = ["./src/**/*.{js,jsx,ts,tsx}"];
export const presets = [require("nativewind/preset")];
export const theme = {
  extend: {
    fontFamily: {
      sans: ['Poppins_400Regular'],
      medium: ['Poppins_500Medium'],
      semibold: ['Poppins_600SemiBold'],
      bold: ['Poppins_700Bold'],
    },
    colors: {
        primary: {
          DEFAULT: "#2563EB", // Royal Blue
          light: "#60A5FA",
          dark: "#1E40AF",
        },
        background: "#FFFFFF", // Pure White
        card: "#FFFFFF",
        accent: "#2563EB", // Unified Blue
        "status-success": "#10B981",
        "status-busy": "#9CA3AF",
    }
  },
};
export const plugins = [];