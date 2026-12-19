import { IonButton, IonContent, IonIcon, IonModal } from '@ionic/react';
import { arrowForwardOutline } from "ionicons/icons";
import React, { useCallback, useEffect, useState } from 'react';
import "../../pages/admin/SurveyAdmin.css";
import { AnswerReturnDTO, QuestionReturnDTO, TeamReturnDTO, QuestionType } from "../../util/api/config/dto";
import { SurveyModalResult } from "../../util/api/config/interfaces";
import { AdminSurveyService, PublicRegistrationService } from '../../util/service';
import Toast from '../Toast';
import { useTranslation } from 'react-i18next';

const SurveyAnswerModal: React.FC<{ showModal: boolean, closeModal: (survey: SurveyModalResult) => void, question: QuestionReturnDTO }> = ({ showModal, closeModal, question }) => {
    const { t } = useTranslation();
    const [answers, setAnswers] = useState<AnswerReturnDTO[]>([]);
    const [answersCount, setAnswersCount] = useState<number[]>([]);
    const [totalAnswers, setTotalAnswers] = useState<number>(0);
    const [teams, setTeams] = useState<TeamReturnDTO[]>([]);

    const [error, setError] = useState<string>('');
    const [showToast, setShowToast] = useState<boolean>(false);

    const { id: questionId, questionType } = question;

    const getAnswersToQuestion = useCallback(() => {
        if (questionType === QuestionType.FREE_TEXT || questionType === QuestionType.TEAM_ONE_FREE_TEXT) {
            Promise.all([
                AdminSurveyService.getAnswersOfQuestion(questionId),
                AdminSurveyService.getNumberOfAnswers(questionId)
            ])
                .then(([answers, total]) => {
                    setAnswers(answers);
                    setTotalAnswers(total);
                })
                .catch(error => {
                    setError(error.message);
                    setShowToast(true);
                });
        } else {
            Promise.all([
                AdminSurveyService.getStatisticsOfQuestion(questionId),
                AdminSurveyService.getNumberOfAnswers(questionId)
            ])
                .then(([statistics, total]) => {
                    setAnswersCount(statistics);
                    setTotalAnswers(total);
                })
                .catch(error => {
                    setError(error.message);
                    setShowToast(true);
                });
        }
    }, [questionId, questionType]);

    const getAllTeams = () => {
        PublicRegistrationService.getTeams()
            .then(fetchedTeams => {
                setTeams(fetchedTeams);
            })
            .catch(error => {
                setError(error.message);
                setShowToast(true);
            });
    };

    const renderResults = () => {
        switch (question.questionType) {
            case QuestionType.FREE_TEXT:
                return answers.map(answer => (
                    <li key={answer.id}> {answer.freeTextAnswer} </li>
                ));
            case QuestionType.TEAM_ONE_FREE_TEXT:
                return answers.map(answer => (
                    <li key={answer.id}> {teams.find(team => team.id === answer.teamSelectedOption)?.teamName}: {answer.freeTextAnswer} </li>
                ));
            default:
                return question.options.map((option, index) => (
                    <li key={option}> {option}: {answersCount[index]} </li>
                ));
        }
    };

    useEffect(() => {
        if (showModal) getAnswersToQuestion();
        if (question.questionType === QuestionType.TEAM_ONE_FREE_TEXT) {
            getAllTeams();
        }
    }, [showModal, question.questionType, getAnswersToQuestion]);

    return (
        <IonModal isOpen={showModal} onDidDismiss={() => closeModal({ surveyResults: false })}>
            <IonContent>
                <h4>{question.questionText}</h4>
                <h4>{t('admin.surveys.resultCount', { count: totalAnswers })}</h4>
                <div className={"allTeamResult"} style={{ marginBottom: '50px' }}>
                    <ul>
                        {renderResults()}
                    </ul>
                </div>
                <div className={"playedContainer"}>
                    <IonButton onClick={() => closeModal({ surveyResults: false })} className={"round"}
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                closeModal({ surveyResults: false });
                            }
                        }}
                    >
                        <div>
                            <p>{t('admin.surveys.closeResults')}</p>
                            <IonIcon slot="end" icon={arrowForwardOutline}></IonIcon>
                        </div>
                    </IonButton>
                </div>
            </IonContent>
            <Toast
                message={error}
                showToast={showToast}
                setShowToast={setShowToast}
                isError={true}
            />
        </IonModal>

    );
};

export default SurveyAnswerModal;
