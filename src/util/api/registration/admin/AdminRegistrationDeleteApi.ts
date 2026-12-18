import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";

const BASE_URL = ApiPath.createPath('ADMIN', 'REGISTRATION');

export const deleteTeam = async (id: number): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}/${id}`);
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.scheduleAlreadyCreated',
            404: 'errors.teamNotFound',
            401: 'errors.unauthorized',
            default: 'errors.teamNotDeleted',
        });
    }
};

export const deleteAllTeams = async (): Promise<void> => {
    try {
        await apiClient.delete(BASE_URL);
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.scheduleAlreadyCreated',
            401: 'errors.unauthorized',
            default: 'errors.teamsNotDeleted',
        });
    }
};