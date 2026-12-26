import data from "@/data/locations.json";

const locations: Record<string, string[]> = data;

export const districts = Object.keys(locations);

export const upazilasOf = (district: string) => locations[district] ?? [];
