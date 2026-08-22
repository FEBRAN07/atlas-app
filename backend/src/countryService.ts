import { ICountry } from "./types/countryTypes";
import { Region } from "./types/enums";

export function searchCountriesByName(countries: ICountry[], searchTerm: string): ICountry[] {
    const normalizedTerm: string = searchTerm.trim().toLowerCase();
    if (normalizedTerm === "") {
        return countries;
    }
    return countries.filter((c: ICountry) => {
        return c.name.common.toLowerCase().includes(normalizedTerm);
    });
}

export function filterCountriesByRegion(countries: ICountry[], region: Region): ICountry[] {
    return countries.filter((c: ICountry) => c.region === region);
}
