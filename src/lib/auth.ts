import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { getPool } from "./db";

export const auth = betterAuth({
  database: getPool(),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  trustedOrigins: [
    "https://ddia-v2-study-guide.vercel.app",
    "https://*.vercel.app",
    "http://localhost:3000",
    "http://localhost:3005",
  ],
  plugins: [nextCookies()],
});
