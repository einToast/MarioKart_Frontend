import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { QuestionReturnDTO } from "../../config/dto";

const BASE_URL = ApiPath.createPath('PUBLIC', 'SURVEY');

export const getVisibleQuestions = async (): Promise<QuestionReturnDTO[]> => {
    try {
        const response = await apiClient.get<QuestionReturnDTO[]>(`${BASE_URL}/visible`);
        return response.data;
    } catch (error) {
        throw toApiError(error, { default: 'errors.questionsNotLoaded' });
    }
}

export const getStatisticsOfQuestion = async (questionId: number): Promise<number[]> => {
    try {
        const response = await apiClient.get<number[]>(`${BASE_URL}/${questionId}/statistics`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            409: 'errors.questionNotEvaluated',
            404: 'errors.questionNotFoundAlt',
            400: 'errors.questionNotEvaluable',
            default: 'errors.questionNotLoaded',
        });
    }
}