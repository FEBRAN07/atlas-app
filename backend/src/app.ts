import express, { Application, Request, Response } from "express";
import { Region } from "./types/enums";
import { fetchAllCountries } from "./api";
import { searchCountriesByName, filterCountriesByRegion } from "./countryService";
import { ICountry } from "./types/countryTypes";

const app: Application = express();
const PORT: number = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    return res.json({ message: "API Funcionando" });
});

let countriesCache: ICountry[] | null = null;

async function getCountries(): Promise<ICountry[]> {
    if (countriesCache === null) {
        countriesCache = await fetchAllCountries();
    }
    return countriesCache;
}

app.get("/countries", async (req: Request, res: Response) => {
    try {
        const countries = await fetchAllCountries();
        return res.status(200).json({
            total: countries.length,
            countries,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Erro desconhecido.";
        return res.status(502).json({ error: message });
    }
});

app.get("/countries/search", async (req: Request, res: Response) => {
    const { name } = req.query;
    console.log(name);
    if (typeof name !== "string") {
        return res.status(400).json({ error: "Parâmetro name deve ser uma string" });
    }

    try {
        const countries = await getCountries();
        const results = searchCountriesByName(countries, name);
        return res.status(200).json({ total: results.length, countries: results });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Erro desconhecido";
        return res.status(502).json({ error: message });
    }
});

app.get("/countries/region/:region", async (req: Request, res: Response) => {
    const { region } = req.params;
    const validRegions: string[] = Object.values(Region);

    if (typeof region !== "string" || !validRegions.includes(region)) {
        return res.status(400).json({ error: "Regiao invalida" });
    }

    try {
        const countries = await getCountries();
        const results = filterCountriesByRegion(countries, region as Region);
        return res.status(200).json({ total: results.length, countries: results });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Erro desconhecido";
        return res.status(502).json({ error: message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}...`);
});
