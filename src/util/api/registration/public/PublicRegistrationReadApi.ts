import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { CharacterReturnDTO, TeamReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('PUBLIC', 'REGISTRATION');

export const getTeams = async (): Promise<TeamReturnDTO[]> => {
    try {
        const response = await apiClient.get<TeamReturnDTO[]>(BASE_URL);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.teamsNotLoaded' });
    }
};

export const getTeamsSortedByGroupPoints = async (): Promise<TeamReturnDTO[]> => {
    try {
        const response = await apiClient.get<TeamReturnDTO[]>(`${BASE_URL}/sortedByGroupPoints`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.teamsNotLoaded' });
    }
};

export const getTeamsSortedByTeamName = async (): Promise<TeamReturnDTO[]> => {
    try {
        const response = await apiClient.get<TeamReturnDTO[]>(`${BASE_URL}/sortedByTeamName`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.teamsNotLoaded' });
    }
};

export const getAvailableCharacters = async (): Promise<CharacterReturnDTO[]> => {
    try {
        const response = await apiClient.get<CharacterReturnDTO[]>(`${BASE_URL}/characters/available`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.charactersNotLoaded' });
    }
};

export const getTeamsNotInRound = async (roundId: number): Promise<TeamReturnDTO[]> => {
    try {
        const response = await apiClient.get<TeamReturnDTO[]>(`${BASE_URL}/notInRound/${roundId}`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.teamsNotLoaded' });
    }
};