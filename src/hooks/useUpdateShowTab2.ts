import { useCallback } from 'react';
import { PublicScheduleService } from '../util/service';

export const useUpdateShowTab2 = (setShowTab2: (showTab2: boolean) => void) =>
    useCallback(() => {
        PublicScheduleService.isRankingShown().then(setShowTab2).catch(error => {
            console.error("Error fetching schedule data:", error);
        });
    }, [setShowTab2]);
