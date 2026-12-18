import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { TeamInputDTO, TeamReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'REGISTRATION');

export const updateTeam = async (id: number, team: TeamInputDTO): Promise<TeamReturnDTO> => {
    try {
        const response = await apiClient.put<TeamReturnDTO>(`${BASE_URL}/${id}`, team);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.teamNotFound',
            401: 'errors.unauthorized',
            400: 'errors.characterTaken',
            default: 'errors.teamNotUpdated',
        });
    }
};

export const resetEveryTeamFinalParticipation = async (): Promise<TeamReturnDTO[]> => {
    try {
        const response = await apiClient.put<TeamReturnDTO[]>(`${BASE_URL}/finalParticipation/reset`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.teamsNotReset',
        });
    }
}