import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { TournamentDTO } from "../../config/dto";

const BASE_URL = ApiPath.createPath('PUBLIC', 'SETTINGS');

export const getSettings = async (): Promise<TournamentDTO> => {
    try {
        const response = await apiClient.get<TournamentDTO>(BASE_URL);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.settingsNotFound',
            401: 'errors.unauthorized',
            default: 'errors.settingsNotLoaded',
        });
    }
};