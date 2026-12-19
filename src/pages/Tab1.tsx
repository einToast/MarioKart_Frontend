import { IonContent, IonPage, IonRefresher, IonRefresherContent } from '@ionic/react';
import React, { useCallback, useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import './Tab1.css';

import { useLocation } from "react-router";
import 'swiper/css';
import 'swiper/css/navigation';
import { RoundDisplay } from "../components/rounds/RoundDisplay";
import { ALL_GAMES, OWN_GAMES, RoundHeader } from "../components/rounds/RoundHeader";
import Toast from '../components/Toast';
import { useRoundData } from "../hooks/useRoundData";
import { useSwitches } from "../hooks/useSwitches";
import { useWebSocketConnection } from "../hooks/useWebSocketConnection";
import { ShowTab2Props, User } from '../util/api/config/interfaces';
import { PublicCookiesService, PublicScheduleService } from '../util/service';
import { useTranslation } from 'react-i18next';

const Tab1: React.FC<ShowTab2Props> = ({ setShowTab2 }: ShowTab2Props) => {
    const { t } = useTranslation();
    const [user] = useState<User | null>(() => PublicCookiesService.getUser());
    const [selectedOption, setSelectedOption] = useState(() => PublicCookiesService.getSelectedGamesOption() || OWN_GAMES);

    const [showToast, setShowToast] = useState<boolean>(false);

    const [loading, setLoading] = useState<boolean>(false);

    const location = useLocation();
    const isFirstLocationRef = useRef(true);

    const {
        currentRound,
        nextRound,
        teamsNotInCurrentRound,
        teamsNotInNextRound,
        showTab2,
        error,
        refreshRounds
    } = useRoundData();

    useWebSocketConnection('/topic/rounds', refreshRounds);

    const { switches, reloadSwitches } = useSwitches(location);

    const handleOptionChange = (option: string) => {
        setSelectedOption(option);
        PublicCookiesService.setSelectedGamesOption(option);
    };

    const updateShowTab2 = useCallback(() => {
        PublicScheduleService.getOverview().then(overview => {
            setShowTab2(PublicScheduleService.isTab2Shown(overview));
        }).catch(error => {
            console.error("Error fetching schedule data:", error);
        });
    }, [setShowTab2]);

    const [shownError, setShownError] = useState(error);
    if (shownError !== error) {
        setShownError(error);
        if (error) {
            setShowToast(true);
        }
    }
    const [shownLocation, setShownLocation] = useState(location);
    if (shownLocation !== location) {
        setShownLocation(location);
        setSelectedOption(PublicCookiesService.getSelectedGamesOption() || OWN_GAMES);
    }

    const handleRefresh = async (event: CustomEvent) => {
        setLoading(true);

        reloadSwitches();
        await Promise.all([
            refreshRounds(),
            new Promise(resolve => setTimeout(resolve, 500)),
        ]);

        setLoading(false);
        event.detail.complete();
    };

    useEffect(() => {
        if (showTab2 !== null) {
            setShowTab2(showTab2);
        }
    }, [showTab2, setShowTab2]);

    useEffect(() => {
        if (selectedOption === ALL_GAMES) {
            document.body.classList.add('all-games-selected');
        } else {
            document.body.classList.remove('all-games-selected');
        }
    }, [selectedOption]);

    useEffect(() => {
        if (isFirstLocationRef.current) {
            isFirstLocationRef.current = false;
            return;
        }
        updateShowTab2();
    }, [location, updateShowTab2]);

    return (
        <IonPage>
            <Header />
            <IonContent fullscreen>
                <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
                    <IonRefresherContent refreshingSpinner="crescent" />
                </IonRefresher>

                <RoundHeader
                    title={t('schedule.title')}
                    onOptionChange={handleOptionChange}
                    selectedOption={selectedOption}
                    loading={loading}
                />
                <div>
                    <RoundDisplay
                        round={currentRound}
                        title={selectedOption === ALL_GAMES ? t('schedule.currentGames') : t('schedule.currentGame')}
                        user={user ?? null}
                        viewType={selectedOption === ALL_GAMES ? 'all' : 'personal'}
                        teamsNotInRound={teamsNotInCurrentRound}
                        switches={switches}
                        loading={loading}
                    />

                    <RoundDisplay
                        round={nextRound}
                        title={selectedOption === ALL_GAMES ? t('schedule.nextGames') : t('schedule.nextGame')}
                        user={user ?? null}
                        viewType={selectedOption === ALL_GAMES ? 'all' : 'personal'}
                        teamsNotInRound={teamsNotInNextRound}
                        switches={switches}
                        loading={loading}
                    />
                </div>
            </IonContent>

            <Toast
                message={error}
                showToast={showToast}
                setShowToast={setShowToast}
                isError={true}
            ></Toast>
        </IonPage>
    );
};

export default Tab1;
