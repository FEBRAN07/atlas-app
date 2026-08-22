import { ICountry } from "./types/countryTypes";
import { Region, Subregion, Continent } from "./types/enums";
import { IRawCountry } from "./types/rawTypes";

function asRegion(value: string): Region {
    return value as Region;
}

function asSubregion(value: string): Subregion {
    return value as Subregion;
}

function asContinent(value: string): Continent {
    return value as Continent;
}

export function mapToICountry(raw: IRawCountry): ICountry {
    return {
        name: {
            common: raw.names.common,
        },
        codes: {
            alpha2: raw.codes.alpha_2,
            alpha3: raw.codes.alpha_3,
        },
        capital: (raw.capitals ?? []).map((c) => c.name),
        flagEmoji: raw.flag.emoji,
        region: asRegion(raw.region),
        subregion: asSubregion(raw.subregion ?? ""),
        continents: raw.continents.map(asContinent),
        currencies: raw.currencies ?? {},
        languages: (raw.languages ?? []).map((l) => l.name),
        population: raw.population,
    };
}
