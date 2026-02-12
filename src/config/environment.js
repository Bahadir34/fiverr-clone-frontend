export const config = {
  API_BASE_URL: import.meta.env.VITE_API_URL,
  isProduction: import.meta.env.VITE_NODE_ENV === "production",
  isDevelopment: import.meta.env.VITE_NODE_ENV === "development",
};
