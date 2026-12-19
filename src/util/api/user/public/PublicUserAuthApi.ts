import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { AuthenticationRequestDTO, AuthenticationResponseDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('PUBLIC', 'USER');

export const login = async (request: AuthenticationRequestDTO): Promise<AuthenticationResponseDTO> => {
    try {
        const response = await apiClient.post<AuthenticationResponseDTO>(`${BASE_URL}/login`, request);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.wrongCredentials',
            default: 'errors.loginFailed',
        });
    }
};

export const logout = async (): Promise<void> => {
    try {
        await apiClient.post<void>(`${BASE_URL}/logout`);
    } catch (error) {
        throw toApiError(error, { default: 'errors.logoutFailed' });
    }
};

export const check = async (): Promise<AuthenticationResponseDTO> => {
    try {
        const response = await apiClient.get<AuthenticationResponseDTO>(`${BASE_URL}/login/check`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { 401: 'errors.loginExpired' });
    }
};
