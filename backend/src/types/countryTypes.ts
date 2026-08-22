import { Region, Subregion, Continent } from "./enums";

export interface ICountryName {
    common: string;
}

export interface ICountryCodes {
    alpha2: string;
    alpha3: string;
}

export interface ICurrency {
    name: string;
    symbol: string;
}

export type ICurrencies = Record<string, ICurrency>;

export type ILanguages = string[];

export interface ICountry {
    name: ICountryName;
    codes: ICountryCodes;
    capital: string[];
    flagEmoji: string;
    region: Region;
    subregion: Subregion;
    continents: Continent[];
    currencies: ICurrencies;
    languages: ILanguages;
    population: number;
}
