import type { BloodGroup, Role, UserStatus } from "./constants";

export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

export type DonationInput = {
  recipientName: string;
  district: string;
  upazila: string;
  hospital: string;
  address: string;
  bloodGroup: BloodGroup;
  date: string;
  time: string;
  message: string;
};

export type Donation = DonationInput & {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  status: DonationStatus;
  donor: { id: string; name: string; email: string } | null;
  createdAt: string;
};

export type DonationSummary = Pick<
  Donation,
  "id" | "recipientName" | "district" | "upazila" | "bloodGroup" | "date" | "time" | "status"
>;

export type Donor = {
  id: string;
  name: string;
  image?: string | null;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
};

export type Page<T> = { items: T[]; total: number; page: number; pages: number };

export type User = Donor & { email: string; role: Role; status: UserStatus };

export type Totals = { donors: number; requests: number; funding: number };

export type TrendRange = "daily" | "weekly" | "monthly";

export type TrendPoint = { start: string; count: number };

export type Fund = { id: string; name: string; amount: number; createdAt: string };

export type DonorQuery = { bloodGroup: string; district: string; upazila: string };
