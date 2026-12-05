import "server-only";

export function getBackendApiUrl() {
  return (process.env.BACKEND_API_URL || "http://localhost:3000").replace(/\/+$/, "");
}
