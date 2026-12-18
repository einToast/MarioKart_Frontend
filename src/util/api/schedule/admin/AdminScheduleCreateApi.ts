import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { RoundReturnDTO, ScheduleInputDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'SCHEDULE');

export const createSchedule = async (scheduleInput: ScheduleInputDTO): Promise<RoundReturnDTO[]> => {
    try {
        const response = await apiClient.post<RoundReturnDTO[]>(`${BASE_URL}/create/schedule`, scheduleInput);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.scheduleExists',
            404: 'errors.notEnoughTeamsForSchedule',
            401: 'errors.unauthorized',
            400: 'errors.invalidScheduleParameters',
            500: 'errors.notificationNotSent',
            default: 'errors.scheduleNotCreated',
        });
    }
};

export const createFinalSchedule = async (): Promise<RoundReturnDTO[]> => {
    try {
        const response = await apiClient.post<RoundReturnDTO[]>(`${BASE_URL}/create/final_schedule`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.finalExists',
            404: 'errors.notEnoughTeams',
            401: 'errors.unauthorized',
            400: 'errors.roundsNotPlayed',
            500: 'errors.notificationNotSent',
            default: 'errors.finalNotCreated',
        });
    }
};