import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { NotificationSubscriptionDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('PUBLIC', 'NOTIFICATION');


export const subscribe = async (subscriptionData: NotificationSubscriptionDTO): Promise<void> => {
    try {
        await apiClient.post(`${BASE_URL}/subscribe`, subscriptionData);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.notificationsNotEnabled',
        });
    }
};