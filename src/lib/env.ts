import "server-only";

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const env = {
  mongoUri: required("MONGODB_URI"),
  dbName: process.env.DB_NAME || "fatickchari-blood-seba",
  authSecret: required("BETTER_AUTH_SECRET"),
  authUrl: required("BETTER_AUTH_URL").replace(/\/$/, ""),
};
