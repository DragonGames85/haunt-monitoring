import React, { useEffect } from 'react';

import styles from './Notification.module.scss';

interface NotificationProps {
    message: string;
    type?: 'error' | 'success';
    onClose: () => void;
    duration?: number;
}

export const Notification: React.FC<NotificationProps> = ({ message, type = 'error', onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [onClose, duration]);

    return (
        <div className={`${styles.notification} ${styles[type]}`}>
            <div className={styles.content}>
                <span className={styles.message}>{message}</span>
                <button className={styles.close} onClick={onClose}>
                    ×
                </button>
            </div>
        </div>
    );
};
