// Path: neural_nexus_frontend/src/config/env.ts
const isDevelopment = process.env.NODE_ENV === "development";

// Helper function to determine API URL
const determineApiUrl = () => {
  const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  const defaultUrl = isDevelopment
    ? "http://localhost:8000"
    : "https://nns-backend-production.up.railway.app";

  return configuredUrl || defaultUrl;
};

export const env = {
  NEXT_PUBLIC_API_URL: determineApiUrl(),
} as const;

if (isDevelopment) {
  console.log("[ENV Config]", {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_API_URL: env.NEXT_PUBLIC_API_URL,
    IS_SERVER: typeof window === "undefined",
  });
}

// Add type safety
export type Env = typeof env;

// Validate configuration
if (!env.NEXT_PUBLIC_API_URL) {
  throw new Error(
    "API URL is not configured. Please check your environment variables.",
  );
}

// Export validation helper
export const validateEnv = () => {
  if (!env.NEXT_PUBLIC_API_URL) {
    throw new Error("API URL is not configured");
  }
  return true;
};
