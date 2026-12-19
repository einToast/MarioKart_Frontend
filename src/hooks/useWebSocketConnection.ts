import { useCallback, useEffect, useEffectEvent, useSyncExternalStore } from 'react';
import { useWebSocket } from '../components/WebSocketContext';
import { reloadDelay } from '../util/service/websockets/reloadDelay';

export const useWebSocketConnection = (topic: string, onMessageReceived: () => void) => {
    const wsService = useWebSocket();

    const subscribeToConnection = useCallback((onChange: () => void) => wsService.addConnectionListener(onChange), [wsService]);
    const isConnected = useSyncExternalStore(subscribeToConnection, () => wsService.isConnected());

    const reload = useEffectEvent(onMessageReceived);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        const reloadSoon = () => {
            if (timer !== undefined) {
                return;
            }
            timer = setTimeout(() => {
                timer = undefined;
                reload();
            }, reloadDelay());
        };

        const unsubscribe = wsService.subscribe(topic, reloadSoon);
        const removeConnectionListener = wsService.addConnectionListener((_connected, reconnected) => {
            if (reconnected) {
                reloadSoon();
            }
        });

        return () => {
            unsubscribe();
            removeConnectionListener();
            clearTimeout(timer);
        };
    }, [wsService, topic]);

    return isConnected;
};
