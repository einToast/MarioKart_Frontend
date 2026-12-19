import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { BreakInputDTO, BreakReturnDTO, GameInputFullDTO, GameReturnDTO, PointsInputDTO, PointsReturnDTO, RoundInputDTO, RoundInputFullDTO, RoundReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'SCHEDULE');

export const updateRoundPlayed = async (roundId: number, round: RoundInputDTO): Promise<RoundReturnDTO> => {
    try {
        const response = await apiClient.put<RoundReturnDTO>(`${BASE_URL}/rounds/${roundId}`, round);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.breakNotEnded',
            404: 'errors.roundNotFound',
            401: 'errors.unauthorized',
            500: 'errors.notificationNotSent',
            default: 'errors.roundNotUpdated',
        });
    }
};

export const updatePoints = async (
    roundId: number,
    gameId: number,
    teamId: number,
    points: PointsInputDTO
): Promise<PointsReturnDTO> => {
    try {
        const response = await apiClient.put<PointsReturnDTO>(
            `${BASE_URL}/rounds/${roundId}/games/${gameId}/teams/${teamId}/points`,
            points
        );
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.entryNotFound',
            401: 'errors.unauthorized',
            default: 'errors.pointsNotUpdated',
        });
    }
};

export const updateBreak = async (breakData: BreakInputDTO): Promise<BreakReturnDTO> => {
    try {
        const response = await apiClient.put<BreakReturnDTO>(`${BASE_URL}/break`, breakData);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.breakNotFound',
            401: 'errors.unauthorized',
            500: 'errors.notificationNotSent',
            default: 'errors.breakNotUpdated',
        });
    }
};

export const updateRoundFull = async (roundId: number, round: RoundInputFullDTO): Promise<RoundReturnDTO> => {
    try {
        const response = await apiClient.put<RoundReturnDTO>(`${BASE_URL}/rounds/${roundId}/full`, round);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.breakNotEnded',
            404: 'errors.roundNotFound',
            401: 'errors.unauthorized',
            500: 'errors.notificationNotSent',
            default: 'errors.roundNotUpdated',
        });
    }
};

export const updateGame = async (gameId: number, game: GameInputFullDTO): Promise<GameReturnDTO> => {
    try {
        const response = await apiClient.put<GameReturnDTO>(`${BASE_URL}/games/${gameId}`, game);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.gameNotFound',
            401: 'errors.unauthorized',
            default: 'errors.gameNotUpdated',
        });
    }
};
