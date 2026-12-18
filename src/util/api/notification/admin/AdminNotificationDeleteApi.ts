import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";

const BASE_URL = ApiPath.createPath('ADMIN', 'NOTIFICATION');

export const deleteAllSubscriptions = async (): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}/subscriptions`);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.subscriptionsNotDeleted',
        });
    }
};
