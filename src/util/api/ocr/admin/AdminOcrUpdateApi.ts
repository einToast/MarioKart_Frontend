import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { ProviderInputDTO, ProviderReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'OCR');

export const updateProviderConfig = async (providerName: string, config: ProviderInputDTO): Promise<ProviderReturnDTO> => {
    try {
        const response = await apiClient.put<ProviderReturnDTO>(`${BASE_URL}/${providerName}/config`, config);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.providerConfigNotSaved',
        });
    }
};
