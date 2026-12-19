import { IonAccordion, IonButton, IonIcon, IonItem, } from "@ionic/react";
import React, { useCallback, useEffect, useState } from "react";
import "../../pages/admin/Points.css";
import { QuestionReturnDTO } from "../../util/api/config/dto";
import { User } from "../../util/api/config/interfaces";
import { PublicCookiesService, PublicSurveyService } from "../../util/service";
import Toast from '../Toast';
import { useTranslation } from 'react-i18next';
import { useLocalize } from '../../hooks/useLocalize';
import { voteIndicator } from './voteIndicator';

const MultipleChoiceSurveyComponent: React.FC<{ multipleChoiceQuestion: QuestionReturnDTO, toggleAccordion: () => void }> = ({ multipleChoiceQuestion, toggleAccordion }) => {
    const { t } = useTranslation();
    const localize = useLocalize();
    const display = localize(multipleChoiceQuestion);
    const { active, id: questionId } = multipleChoiceQuestion;
    const [vote, setVote] = useState<number>(-1);
    const [results, setResults] = useState<number[]>([0, 0, 0, 0]);

    const [user] = useState<User | null>(() => PublicCookiesService.getUser());
    const [error, setError] = useState<string>('');
    const [showToast, setShowToast] = useState<boolean>(false);

    const answerCookieKey = multipleChoiceQuestion.questionText + multipleChoiceQuestion.id;
    const [answer, setAnswer] = useState(() => PublicSurveyService.getAnswerCookie(answerCookieKey));
    const votedId = answer === -1 ? -1 : Number.parseInt(answer.answerId);
    const indicator = voteIndicator(multipleChoiceQuestion.active, answer);

    const handleSaveVote = () => {
        PublicSurveyService.submitAnswer(multipleChoiceQuestion, vote, user?.teamId || -1)
            .then(savedVote => {
                if (savedVote) {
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
    }

    const showResults = useCallback(() => {
        if (!active) {
            PublicSurveyService.getStatisticsOfQuestion(questionId)
                .then(setResults)
                .catch(error => {
                    setError(error.message);
                    setShowToast(true);
                });
        }
    }, [active, questionId]);

    useEffect(() => {
        showResults();
    }, [showResults]);

    return (
        <IonAccordion value={multipleChoiceQuestion.id.toString()} >
            <IonItem slot="header" color="light" disabled={votedId !== -1 || !multipleChoiceQuestion.active} onClick={showResults}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        showResults();
                    }
                }}
            >
                <IonIcon icon={indicator} slot="end" />
                <h3 className="weiss">{display.questionText}</h3>
            </IonItem>

            <div className="ion-padding" slot="content">
                <div className={"inputContainer"}>
                    {
                        display.options.map((option, index: number) => {
                            return (
                                <IonButton slot="start" shape="round"
                                    className={!multipleChoiceQuestion.active ? 'bsurvey' : ''}
                                    onClick={votedId === -1 ? () => setVote(index) : undefined}
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            if (votedId === -1) {
                                                setVote(index);
                                            }
                                        }
                                    }}
                                    key={option}
                                    disabled={!(vote == index || votedId == index) && votedId !== -1}
                                    style={{
                                        pointerEvents: (votedId !== -1 || !multipleChoiceQuestion.active) ? 'none' : 'auto',
                                        opacity: vote == index || votedId == index ? 1 : 0.5,
                                        "--gradient-percentage": `${results[index] / Math.max(results.reduce((a, b) => a + b), 1) * 100}%`,
                                    }}

                                >
                                    <div className="button-content">
                                        <p>{option}</p>
                                        {!multipleChoiceQuestion.active && (
                                            <p>{Math.round((results[index] / Math.max(results.reduce((a, b) => a + b), 1)) * 100)}%</p>
                                        )}

                                    </div>
                                </IonButton>)
                        })
                    }
                </div>
                {multipleChoiceQuestion.active && votedId === -1 && (
                    <IonButton
                        className={"button"}
                        onClick={() => handleSaveVote()}
                        disabled={votedId !== -1 || !multipleChoiceQuestion.active || vote === -1}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                handleSaveVote();
                            }
                        }}
                    >
                        {t('survey.saveAnswer')}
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

export default React.memo(MultipleChoiceSurveyComponent);
