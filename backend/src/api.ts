import axios, { AxiosError } from "axios";
import dotenv from "dotenv";
import { ICountry } from "./types/countryTypes";
import { IApiListResponse } from "./types/rawTypes";
import { mapToICountry } from "./mapper";

dotenv.config();

const API_KEY: string | undefined = process.env.API_KEY;
const BASE_URL = "https://api.restcountries.com/countries/v5";
const PAGE_LIMIT = 100;

if (!API_KEY) {
    console.log("ERRO: API KEY não configurada");
    process.exit(1);
}

async function fetchCountriesPage(offset: number): Promise<IApiListResponse> {
    const response = await axios.get<IApiListResponse>(BASE_URL, {
        params: {
            limit: PAGE_LIMIT,
            offset,
        },
        headers: {
            Authorization: `Bearer ${API_KEY}`,
        },
    });

    return response.data;
}

export async function fetchAllCountries(): Promise<ICountry[]> {
    try {
        const allCountries: ICountry[] = [];
        let offset = 0;
        let hasMore = true;

        while (hasMore) {
            const page = await fetchCountriesPage(offset);
            const { objects, meta } = page.data;

            allCountries.push(...objects.map(mapToICountry));

            hasMore = meta.more;
            offset += meta.count;
        }
        return allCountries;
    } catch (error) {
        if (error instanceof AxiosError) {
            const apiMessage = error.response?.data?.errors?.[0]?.message;
            throw new Error(`Falha ao buscar países: ${apiMessage ?? error.message}`);
        }
    }
    throw new Error("Erro ao buscar países");
}
