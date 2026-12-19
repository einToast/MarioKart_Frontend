import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";

const BASE_URL = ApiPath.createPath('ADMIN', 'SETTINGS');

export const reset = async (): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}/reset`);
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.scheduleAlreadyCreated',
            401: 'errors.unauthorized',
            default: 'errors.dataNotReset',
        });
    }
}