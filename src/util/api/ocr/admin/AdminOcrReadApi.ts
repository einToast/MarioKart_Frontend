import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { ProviderReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'OCR');

export const getAvailableProviders = async (): Promise<string[]> => {
    try {
        const response = await apiClient.get<string[]>(`${BASE_URL}/available`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.providersNotLoaded',
        });
    }
};

export const getProviderModels = async (providerName: string): Promise<string[]> => {
    try {
        const response = await apiClient.get<string[]>(`${BASE_URL}/${providerName}/models`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.modelsNotLoaded',
        });
    }
};

export const getProviderConfig = async (providerName: string): Promise<ProviderReturnDTO> => {
    try {
        const response = await apiClient.get<ProviderReturnDTO>(`${BASE_URL}/${providerName}/config`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.providerConfigNotLoaded',
        });
    }
};
