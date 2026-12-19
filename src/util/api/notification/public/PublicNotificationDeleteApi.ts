import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { NotificationSubscriptionEndpointDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('PUBLIC', 'NOTIFICATION');

export const unsubscribe = async (subscription: NotificationSubscriptionEndpointDTO): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}/subscription`, { data: subscription });
    } catch (error) {
        throw toApiError(error, { default: 'errors.notificationsNotDisabled' });
    }
};
