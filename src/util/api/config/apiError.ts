import axios, { AxiosError } from "axios";
import i18n from "../../../i18n";
import type de from "../../../i18n/locales/de";

export type ErrorKey = `errors.${keyof typeof de.errors}`;

export type ErrorMessages = Partial<Record<number, ErrorKey>> & { default?: ErrorKey };

export type ErrorResolver = (error: AxiosError) => ErrorKey | undefined;

export class ApiError extends Error {
    readonly status?: number;

    constructor(message: string, status: number | undefined, options: ErrorOptions) {
        super(message, options);
        this.name = "ApiError";
        this.status = status;
    }
}

const findErrorKey = (error: AxiosError, messages: ErrorMessages | ErrorResolver): ErrorKey | undefined => {
    if (typeof messages === "function") {
        return messages(error);
    }
    const status = error.response?.status;
    const mapped = status === undefined ? undefined : messages[status];
    return mapped ?? messages.default;
};

export const toApiError = (error: unknown, messages: ErrorMessages | ErrorResolver): unknown => {
    if (!axios.isAxiosError(error)) {
        return error;
    }
    const key = findErrorKey(error, messages);
    return key ? new ApiError(i18n.t(key), error.response?.status, { cause: error }) : error;
};
