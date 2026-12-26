import "server-only";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { APIError, betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { z } from "zod";
import { BLOOD_GROUPS } from "./constants";
import { db, mongoClient } from "./db";
import { env } from "./env";
import { districts, upazilasOf } from "./locations";

export const auth = betterAuth({
  appName: "FatickChari Blood-Seba",
  baseURL: env.authUrl,
  secret: env.authSecret,
  database: mongodbAdapter(db, { client: mongoClient }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  user: {
    additionalFields: {
      // input: false means a visitor cannot set these from the register form.
      role: { type: "string", defaultValue: "donor", input: false },
      status: { type: "string", defaultValue: "active", input: false },
      bloodGroup: {
        type: "string",
        required: true,
        validator: { input: z.enum(BLOOD_GROUPS) },
      },
      district: {
        type: "string",
        required: true,
        validator: { input: z.string().refine((value) => districts.includes(value)) },
      },
      upazila: {
        type: "string",
        required: true,
        validator: { input: z.string().min(1).max(60) },
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const { district, upazila } = user as unknown as Record<string, string>;
          if (!upazilasOf(district).includes(upazila)) {
            throw new APIError("BAD_REQUEST", {
              message: "Choose an upazila from the selected district",
            });
          }
        },
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        issuer: env.authUrl,
        audience: env.authUrl,
        expirationTime: "15m",
        definePayload: ({ user }) => ({ email: user.email, role: user.role }),
      },
    }),
    // Must stay last so it can set cookies from the other plugins.
    nextCookies(),
  ],
});
