import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { TeamInputDTO, TeamReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('PUBLIC', 'REGISTRATION');

export const registerTeam = async (team: TeamInputDTO): Promise<TeamReturnDTO> => {
    try {
        const response = await apiClient.post<TeamReturnDTO>(BASE_URL, team);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.registrationClosed',
            404: 'errors.characterNotFound',
            400: 'errors.characterRegistered',
            default: 'errors.registrationFailed',
        });
    }
};