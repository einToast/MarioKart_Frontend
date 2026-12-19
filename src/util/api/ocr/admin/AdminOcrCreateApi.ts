import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { OcrInputDTO, OcrReturnDTO } from '../../config/dto';

const BASE_URL = ApiPath.createPath('ADMIN', 'OCR');

export const detectCharacters = async (roundId: number, gameId: number, input: OcrInputDTO): Promise<OcrReturnDTO> => {
    try {
        const response = await apiClient.post<OcrReturnDTO>(`${BASE_URL}/${roundId}/${gameId}`, input);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.gameNotFound',
            401: 'errors.unauthorized',
            default: 'errors.photoNotEvaluated',
        });
    }
};
