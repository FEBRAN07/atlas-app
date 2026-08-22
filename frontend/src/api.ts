import type { CountriesResponse, Region } from "./types";

async function request(path: string): Promise<CountriesResponse> {
  const response = await fetch(path);
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(body?.error ?? "We couldn't load the countries. Please try again.");
  }
  return response.json() as Promise<CountriesResponse>;
}

export const getAllCountries = () => request("/countries");
export const searchCountries = (name: string) => request(`/countries/search?name=${encodeURIComponent(name)}`);
export const getCountriesByRegion = (region: Region) => request(`/countries/region/${region}`);
