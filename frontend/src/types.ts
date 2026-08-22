export type Region = "Africa" | "Americas" | "Antarctic" | "Asia" | "Europe" | "Oceania";

export interface Country {
  name: { common: string };
  codes: { alpha2: string; alpha3: string };
  capital: string[];
  flagEmoji: string;
  region: Region;
  subregion: string;
  continents: string[];
  currencies: Record<string, { name: string; symbol: string }>;
  languages: string[];
  population: number;
}

export interface CountriesResponse {
  total: number;
  countries: Country[];
}
