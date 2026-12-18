import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";

const BASE_URL = ApiPath.createPath('ADMIN', 'SURVEY');

export const deleteQuestion = async (questionId: number): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}/${questionId}`);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.questionNotDeleted',
        });
    }
}

export const deleteAllQuestions = async (): Promise<void> => {
    try {
        await apiClient.delete(`${BASE_URL}`);
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.questionsNotDeleted',
        });
    }
}