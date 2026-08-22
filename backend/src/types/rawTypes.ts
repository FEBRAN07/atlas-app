export interface IRawCountry {
    names: {
        common: string;
        official: string;
    };
    codes: {
        alpha_2: string;
        alpha_3: string;
    };
    capitals?: Array<{ name: string }>;
    flag: {
        emoji: string;
    };
    region: string;
    subregion?: string;
    continents: string[];
    currencies?: Record<string, { name: string; symbol: string }>;
    languages?: Array<{ name: string }>;
    population: number;
}

export interface IApiMeta {
    total: number;
    count: number;
    limit: number;
    offset: number;
    more: boolean;
    request_id?: string;
}

export interface IApiListResponse {
    data: {
        objects: IRawCountry[];
        meta: IApiMeta;
    };
}

export interface IApiErrorResponse {
    errors: Array<{ message: string }>;
}
