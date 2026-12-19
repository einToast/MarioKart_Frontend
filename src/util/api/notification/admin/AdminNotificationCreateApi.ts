import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { NotificationRequestDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'NOTIFICATION');

export const sendNotificationToAll = async (notification: NotificationRequestDTO): Promise<void> => {
    try {
        await apiClient.post(`${BASE_URL}/send`, notification);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.notificationNotSent',
        });
    }
};

export const sendNotificationToTeam = async (teamId: number, notification: NotificationRequestDTO): Promise<void> => {
    console.log('sendNotificationToTeam', teamId, notification);
    
    try {
        await apiClient.post(`${BASE_URL}/send/${teamId}`, notification);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.notificationNotSent',
        });
    }
};