import { IonAccordion, IonButton, IonIcon, IonItem, } from "@ionic/react";
import React, { useState } from "react";
import "../../pages/admin/Points.css";
import '../../pages/Survey.css';
import { QuestionReturnDTO } from "../../util/api/config/dto";
import { User } from "../../util/api/config/interfaces";
import { PublicCookiesService, PublicSurveyService } from "../../util/service";
import Toast from '../Toast';
import { useTranslation } from 'react-i18next';
import { useLocalize } from '../../hooks/useLocalize';
import { voteIndicator } from './voteIndicator';

const TeamOneFreeTextSurveyComponent: React.FC<{ teamOneFreeTextQuestion: QuestionReturnDTO, toggleAccordion: () => void }> = ({ teamOneFreeTextQuestion, toggleAccordion }) => {
    const { t } = useTranslation();
    const localize = useLocalize();
    const display = localize(teamOneFreeTextQuestion);

    const [text, setText] = useState<string>('');

    const [user] = useState<User | null>(() => PublicCookiesService.getUser());
    const [error, setError] = useState<string>('');
    const [showToast, setShowToast] = useState<boolean>(false);

    const answerCookieKey = teamOneFreeTextQuestion.questionText + teamOneFreeTextQuestion.id;
    const [answer, setAnswer] = useState(() => PublicSurveyService.getAnswerCookie(answerCookieKey));
    const votedId = answer === -1 ? -1 : Number.parseInt(answer.answerId);
    const indicator = voteIndicator(teamOneFreeTextQuestion.active, answer);


    const handleSaveVote = () => {
        PublicSurveyService.submitAnswer(teamOneFreeTextQuestion, text, user?.teamId || -1)
            .then(savedVote => {
                if (savedVote) {
                    setText('');
                    setAnswer(PublicSurveyService.getAnswerCookie(answerCookieKey));
                    toggleAccordion();
                } else {
                    setError(t('survey.voteNotSaved'));
                    setShowToast(true);
                }
            })
            .catch(error => {
                setError(error.message);
                setShowToast(true);
            });
    };


    return (
        <IonAccordion value={teamOneFreeTextQuestion.id.toString()}>

            <IonItem slot="header" color="light" disabled={!teamOneFreeTextQuestion.active || votedId !== -1} className={"accordion-button"}>
                <IonIcon icon={indicator} slot="end" />
                <h3 className="weiss">{display.questionText}</h3>
            </IonItem>

            <div className="ion-padding" slot="content">
                <div>
                    <textarea
                        className={"input"}
                        placeholder={!teamOneFreeTextQuestion.active ? t('survey.closed') : t('survey.teamAnswerPlaceholder')}
                        style={{ height: "200px", width: "100%", padding: "10px", marginBottom: "10px", fontSize: "16px" }}
                        value={text}
                        maxLength={PublicSurveyService.MAX_FREE_TEXT_ANSWER_LENGTH}
                        onChange={(e) => setText(e.target.value)}
                        disabled={!teamOneFreeTextQuestion.active || votedId !== -1}
                    />
                </div>
                {teamOneFreeTextQuestion.active && votedId === -1 && (
                    <IonButton
                        className={"button"}
                        onClick={() => handleSaveVote()}
                        disabled={!teamOneFreeTextQuestion.active}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                handleSaveVote();
                            }
                        }}
                    >
                        {t('common.save')}
                    </IonButton>
                )}
            </div>
            <Toast
                message={error}
                showToast={showToast}
                setShowToast={setShowToast}
                isError={true}
            />
        </IonAccordion>
    );
};

export default React.memo(TeamOneFreeTextSurveyComponent);
