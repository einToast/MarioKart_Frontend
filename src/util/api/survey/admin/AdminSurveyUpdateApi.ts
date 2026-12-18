import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { QuestionInputDTO, QuestionReturnDTO } from "../../config/dto";

const BASE_URL = ApiPath.createPath('ADMIN', 'SURVEY');

export const updateQuestion = async (questionId: number, question: QuestionInputDTO): Promise<QuestionReturnDTO> => {
    try {
        const response = await apiClient.put<QuestionReturnDTO>(`${BASE_URL}/${questionId}`, question);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.questionNotFound',
            401: 'errors.unauthorized',
            400: 'errors.questionTypeUnsupported',
            500: 'errors.notificationNotSent',
            default: 'errors.questionNotUpdated',
        });
    }
}