import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { BreakReturnDTO, RoundReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'SCHEDULE');

export const getRounds = async (): Promise<RoundReturnDTO[]> => {
    try {
        const response = await apiClient.get<RoundReturnDTO[]>(`${BASE_URL}/rounds`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.roundsNotLoaded',
        });
    }
};

export const getRoundById = async (roundId: number): Promise<RoundReturnDTO> => {
    try {
        const response = await apiClient.get<RoundReturnDTO>(`${BASE_URL}/rounds/${roundId}`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.roundNotFound',
            401: 'errors.unauthorized',
            default: 'errors.roundNotLoaded',
        });
    }
};

export const getBreak = async (): Promise<BreakReturnDTO> => {
    try {
        const response = await apiClient.get<BreakReturnDTO>(`${BASE_URL}/break`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.breakNotLoaded',
        });
    }
};