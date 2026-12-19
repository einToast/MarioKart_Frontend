import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";

const BASE_URL = ApiPath.createPath('ADMIN', 'NOTIFICATION');

export const getSubscriptionCount = async (): Promise<number> => {
    try {
        const response = await apiClient.get<number>(`${BASE_URL}/subscriptions/count`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.subscriptionCountNotLoaded',
        });
    }
};
