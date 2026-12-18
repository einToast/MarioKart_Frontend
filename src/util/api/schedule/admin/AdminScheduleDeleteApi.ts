import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";

const BASE_URL = ApiPath.createPath('ADMIN', 'SCHEDULE');

export const deleteSchedule = async (): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}/create/schedule`);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.scheduleNotDeleted',
        });
    }
};

export const deleteFinalSchedule = async (): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}/create/final_schedule`);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.finalNotDeleted',
        });
    }
};