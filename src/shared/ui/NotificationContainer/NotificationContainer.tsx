'use client';

import React, { useCallback, useState } from 'react';

import { Notification } from '../Notification/Notification';

interface NotificationData {
    id: string;
    message: string;
    type: 'error' | 'success';
}

interface NotificationContextType {
    showNotification: (message: string, type?: 'error' | 'success') => void;
}

export const NotificationContext = React.createContext<NotificationContextType | null>(null);

export const NotificationContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<NotificationData[]>([]);

    const showNotification = useCallback((message: string, type: 'error' | 'success' = 'error') => {
        const id = Math.random().toString(36).substr(2, 9);
        setNotifications(prev => [...prev, { id, message, type }]);
    }, []);

    const removeNotification = useCallback((id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {notifications.map(notification => (
                <Notification
                    key={notification.id}
                    message={notification.message}
                    type={notification.type}
                    onClose={() => removeNotification(notification.id)}
                />
            ))}
        </NotificationContext.Provider>
    );
};

export const useNotification = () => {
    const context = React.useContext(NotificationContext);
    if (!context) {
        throw new Error('Notification: не найден контекст');
    }
    return context;
};
