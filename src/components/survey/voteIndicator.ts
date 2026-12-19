import { checkmarkCircleOutline, megaphoneOutline, statsChartOutline } from "ionicons/icons";
import { AnswerCookieDTO } from "../../util/api/config/dto";

export const voteIndicator = (active: boolean, answer: AnswerCookieDTO | -1): string => {
    if (!active) {
        return statsChartOutline;
    }
    return answer === -1 || answer.answerId === undefined ? megaphoneOutline : checkmarkCircleOutline;
};
