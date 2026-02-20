export const palette = {
  primaryStart: "#6D28D9", // brand gradient start
  primaryEnd: "#4C1D95", // brand gradient end
  bg: "#F7F7FB", // app background - light theme
  surface: "#FFFFFF", // cards / inputs
  text: "#1F2937", // on-light text
  background: "#F5F5F5",
  textLight: "#D3D3D3",
} as const

// Utilities derived from the base colors (not new colors)
export const alpha = {
  textMuted: "rgba(31, 41, 55, 0.7)",
  border: "rgba(229, 231, 235, 0.5)",
  ripple: "rgba(31, 41, 55, 0.15)",
  scrim: ["rgba(247, 247, 251, 0.8)", "rgba(247, 247, 251, 0.95)"] as [string, string],
}
export const Colors = {
  primary: "#4C1D95",
  accent: "#FFC542",
  neutral100: "#FFFFFF",
  neutral200: "#F4F4F5",
  neutral800: "#1F1F1F",
  success: "#D7F5E9",
  info: "#E5E9FF",
  background: '#F6F7FB',
  card: '#FFFFFF',
  textPrimary: '#1C1C1E',
  textSecondary: '#6B6B74',
  border: '#E8E9EF',
  purple: '#5B21B6',
  purpleSoft: '#EDE6FF',
  pink: '#FF2D55',
  orange: '#ECA861',
  orangeSoft: '#FFE7CC',
  teal: '#39C1B6',
  blue: '#4E9BFF',
  green: '#4CC38A',
  shadow: 'rgba(16, 24, 40, 0.1)',
  primaryLavender: "#CABDFF", // header cards, accents
  primaryLavenderDeep: "#4C1D95", // stronger purple
  accentTeal: "#2DD4BF", // sign-in button, highlights
  orangeWarm: "#F4C7A1", // resources header
  white: "#FFFFFF",
  bg: "#F7F7FB", // consistent light background
  text: "#1F2937",
  textLight: "#9CA3AF",
  textMuted: "#6B7280",
  cardBackground: '#FFFFFF', // card background color
  cardColors: {
    purple: '#EDE9FE',
    pink: '#FCE7F3',
    blue: '#DBEAFE',
    green: '#D1FAE5',
  }, 
  cardBorder: "#E5E7EB",
  statusBar: "#4C1D95",
  navStart: "#56CCF2",
  navEnd: "#2F80ED",
  headerBackground: "#4C1D95",
}
