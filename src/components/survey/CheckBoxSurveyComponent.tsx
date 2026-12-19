import { IonAccordion, IonButton, IonIcon, IonItem, } from "@ionic/react";
import React, { useCallback, useEffect, useState } from "react";
import "../../pages/admin/Points.css";
import { AnswerCookieDTO, QuestionReturnDTO } from "../../util/api/config/dto";
import { User } from "../../util/api/config/interfaces";
import { PublicCookiesService, PublicSurveyService } from "../../util/service";
import Toast from '../Toast';
import { useTranslation } from 'react-i18next';
import { useLocalize } from '../../hooks/useLocalize';
import { voteIndicator } from './voteIndicator';

const votedIds = (answer: AnswerCookieDTO | -1): number[] => {
    if (answer === -1) {
        return [-1];
    }
    if (typeof answer.answerId === 'string' && answer.answerId.includes(',')) {
        return answer.answerId.split(',').map(Number);
    }
    return [Number.parseInt(answer.answerId)];
};

const CheckBoxSurveyComponent: React.FC<{ checkBoxQuestion: QuestionReturnDTO, toggleAccordion: () => void }> = ({ checkBoxQuestion, toggleAccordion }) => {
    const { t } = useTranslation();
    const localize = useLocalize();
    const display = localize(checkBoxQuestion);
    const { active, id: questionId } = checkBoxQuestion;
    const [votes, setVotes] = useState<number[]>([]);
    const [results, setResults] = useState<number[]>([0, 0, 0, 0]);

    const [user] = useState<User | null>(() => PublicCookiesService.getUser());
    const [error, setError] = useState<string>('');
    const [showToast, setShowToast] = useState<boolean>(false);

    const answerCookieKey = checkBoxQuestion.questionText + checkBoxQuestion.id;
    const [answer, setAnswer] = useState(() => PublicSurveyService.getAnswerCookie(answerCookieKey));
    const votedId = votedIds(answer);
    const indicator = voteIndicator(active, answer);

    const handleSaveVote = () => {
        PublicSurveyService.submitAnswer(checkBoxQuestion, votes, user?.teamId || -1)
            .then(vote => {
                if (vote) {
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

    const handleAddVote = (index: number) => {
        if (votes.includes(index)) {
            setVotes(votes.filter(vote => vote !== index));
        } else {
            setVotes([...votes, index]);
        }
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
        <IonAccordion value={checkBoxQuestion.id.toString()}>
            <IonItem slot="header" color="light" disabled={!votedId.includes(-1) || !checkBoxQuestion.active} onClick={showResults}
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
                        display.options.map((option, index) => {
                            return (
                                <IonButton slot="start" shape="round"
                                    className={!checkBoxQuestion.active ? 'bsurvey' : ''}
                                    onClick={votedId.includes(-1) ? () => handleAddVote(index) : undefined}
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            if (votedId.includes(-1)) {
                                                handleAddVote(index);
                                            }
                                        }
                                    }}
                                    key={option}

                                    disabled={!(votes.includes(index) || votedId.includes(index)) && !votedId.includes(-1)}
                                    style={{
                                        pointerEvents: (!votedId.includes(-1) || !checkBoxQuestion.active) ? 'none' : 'auto',
                                        opacity: votes.includes(index) || votedId.includes(index) ? 1 : 0.5,
                                        "--gradient-percentage": `${results[index] / Math.max(results.reduce((a, b) => a + b), 1) * 100}%`,
                                    }}
                                >
                                    <div className="button-content">
                                        <p>{option}</p>
                                        {!checkBoxQuestion.active && (
                                            <p>{Math.round((results[index] / Math.max(results.reduce((a, b) => a + b), 1)) * 100)}%</p>
                                        )}

                                    </div>
                                </IonButton>)
                        })
                    }
                </div>
                {checkBoxQuestion.active && votedId.includes(-1) && (
                    <IonButton
                        className={"button"}
                        onClick={() => handleSaveVote()}
                        disabled={!votedId.includes(-1) || !checkBoxQuestion.active || votes.length === 0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                handleSaveVote();
                            }
                        }}
                    >
                        {t('survey.saveAnswers')}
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

export default React.memo(CheckBoxSurveyComponent);
