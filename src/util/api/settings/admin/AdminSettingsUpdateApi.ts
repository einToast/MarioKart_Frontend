import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { TournamentDTO } from "../../config/dto";

const BASE_URL = ApiPath.createPath('ADMIN', 'SETTINGS');

export const updateSettings = async (updateSettings: TournamentDTO): Promise<TournamentDTO> => {
    try {
        const response = await apiClient.put<TournamentDTO>(BASE_URL, updateSettings);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.scheduleAlreadyCreated',
            400: 'errors.invalidSettings',
            404: 'errors.settingsNotFound',
            401: 'errors.unauthorized',
            default: 'errors.settingsNotUpdated',
        });
    }
}