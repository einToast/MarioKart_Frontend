import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { QuestionInputDTO, QuestionReturnDTO } from "../../config/dto";

const BASE_URL = ApiPath.createPath('ADMIN', 'SURVEY');

export const createQuestion = async (question: QuestionInputDTO): Promise<QuestionReturnDTO> => {
    try {
        const response = await apiClient.post<QuestionReturnDTO>(`${BASE_URL}`, question);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.questionNotCreated',
        });
    }
}