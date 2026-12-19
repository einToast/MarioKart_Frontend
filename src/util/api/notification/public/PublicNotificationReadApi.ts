import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";

const BASE_URL = ApiPath.createPath('PUBLIC', 'NOTIFICATION');

export const getPublicKey = async (): Promise<string> => {
    try {
        const response = await apiClient.get<string>(`${BASE_URL}/public-key`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.publicKeyNotLoaded',
        });
    }
};