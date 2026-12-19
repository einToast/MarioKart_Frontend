import apiClient, { ApiPath } from "../../config/apiClient";
import { toApiError } from "../../config/apiError";
import { AnswerReturnDTO, QuestionReturnDTO } from "../../config/dto";

const BASE_URL = ApiPath.createPath('ADMIN', 'SURVEY');

export const getQuestions = async (): Promise<QuestionReturnDTO[]> => {
    try {
        const response = await apiClient.get<QuestionReturnDTO[]>(`${BASE_URL}`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.questionsNotLoaded',
        });
    }
}

export const getAnswersOfQuestion = async (questionId: number): Promise<AnswerReturnDTO[]> => {
    try {
        const response = await apiClient.get<AnswerReturnDTO[]>(`${BASE_URL}/${questionId}/answers`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.questionNotFoundAlt',
            401: 'errors.unauthorized',
            400: 'errors.questionNotEvaluable',
            default: 'errors.questionNotLoaded',
        });
    }
}

export const getStatisticsOfQuestion = async (questionId: number): Promise<number[]> => {
    try {
        const response = await apiClient.get<number[]>(`${BASE_URL}/${questionId}/statistics`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            404: 'errors.questionNotFoundAlt',
            401: 'errors.unauthorized',
            400: 'errors.questionNotEvaluable',
            default: 'errors.questionNotLoaded',
        });
    }
}

export const getNumberOfAnswers = async (questionId: number): Promise<number> => {
    try {
        const response = await apiClient.get<number>(`${BASE_URL}/${questionId}/answers/count`);
        return response.data;
    } catch (error) {
        throw toApiError(error, {
            401: 'errors.unauthorized',
            default: 'errors.questionNotLoaded',
        });
    }
}
