export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];
export type Role = "donor" | "volunteer" | "admin";
export type UserStatus = "active" | "blocked";
