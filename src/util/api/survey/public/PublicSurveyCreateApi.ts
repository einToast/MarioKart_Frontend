import apiClient, { ApiPath } from "../../config/apiClient";
import { ErrorKey, toApiError } from "../../config/apiError";
import { AnswerInputDTO, AnswerReturnDTO } from "../../config/dto";
import { AxiosError } from "axios";

const BASE_URL = ApiPath.createPath('PUBLIC', 'SURVEY');

const answerErrorKey = (error: AxiosError): ErrorKey => {
    const details = String(error.response?.data);
    switch (error.response?.status) {
        case 429:
            return details.includes("survey key") ? 'errors.alreadyAnswered' : 'errors.tooManyAnswers';
        case 403:
            return 'errors.surveyKeyRequired';
        case 409:
            return 'errors.questionNotAnswerable';
        case 404:
            return 'errors.questionNotFound';
        case 400:
            return details.includes("Invalid answer") ? 'errors.invalidAnswer' : 'errors.notAuthenticated';
        default:
            return 'errors.answerNotSubmitted';
    }
}

export const submitAnswer = async (answer: AnswerInputDTO): Promise<AnswerReturnDTO> => {
    try {
        const response = await apiClient.post(`${BASE_URL}/answer`, answer);
        return response.data;
    } catch (error) {
        throw toApiError(error, answerErrorKey);
    }
}