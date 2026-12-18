import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { RoundReturnDTO, ScheduleOverviewDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('PUBLIC', 'SCHEDULE');

export const getCurrentRounds = async (): Promise<RoundReturnDTO[]> => {
    try {
        const response = await apiClient.get<RoundReturnDTO[]>(`${BASE_URL}/rounds/current`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.currentRoundsNotLoaded' });
    }
};

export const getOverview = async (): Promise<ScheduleOverviewDTO> => {
    try {
        const response = await apiClient.get<ScheduleOverviewDTO>(`${BASE_URL}/overview`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.scheduleNotLoaded' });
    }
};

export const getNumberOfRoundsUnplayed = async (): Promise<number> => {
    try {
        const response = await apiClient.get<number>(`${BASE_URL}/rounds/unplayed`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.unplayedRoundsNotLoaded' });
    }
};

export const isScheduleCreated = async (): Promise<boolean> => {
    try {
        const response = await apiClient.get<boolean>(`${BASE_URL}/create/schedule`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.scheduleStatusNotLoaded' });
    }
};

export const isFinalScheduleCreated = async (): Promise<boolean> => {
    try {
        const response = await apiClient.get<boolean>(`${BASE_URL}/create/final_schedule`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.finalStatusNotLoaded' });
    }
};