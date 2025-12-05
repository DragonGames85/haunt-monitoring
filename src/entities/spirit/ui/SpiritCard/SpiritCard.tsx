import React from 'react';

import { Button } from '@/shared/ui/Button/Button';

import { Spirit } from '@/entities/spirit/model/types';

import styles from './SpiritCard.module.scss';

interface SpiritCardProps {
    spirit: Spirit;
    onCapture: (id: string) => void;
    isCapturing?: boolean;
}

export const SpiritCard: React.FC<SpiritCardProps> = ({ spirit, onCapture, isCapturing = false }) => {
    const getThreatColor = (level: string) => {
        switch (level) {
            case 'Low':
                return styles.low;
            case 'Medium':
                return styles.medium;
            case 'High':
                return styles.high;
            case 'Critical':
                return styles.critical;
            default:
                return styles.low;
        }
    };

    const isCaptured = spirit.status === 'Captured';

    return (
        <div className={`${styles.card} ${isCaptured ? styles.captured : ''}`}>
            <div className={styles.header}>
                <h3 className={styles.name}>{spirit.name}</h3>
                <span className={`${styles.threatLevel} ${getThreatColor(spirit.threatLevel)}`}>
                    {spirit.threatLevel}
                </span>
            </div>

            <div className={styles.body}>
                <div className={styles.info}>
                    <span className={styles.label}>Локация:</span>
                    <span className={styles.value}>{spirit.location}</span>
                </div>
                <div className={styles.info}>
                    <span className={styles.label}>Статус:</span>
                    <span className={`${styles.status} ${isCaptured ? styles.capturedStatus : styles.activeStatus}`}>
                        {isCaptured ? 'Пойман' : 'Активен'}
                    </span>
                </div>
            </div>

            {!isCaptured && (
                <div className={styles.footer}>
                    <Button
                        variant="primary"
                        onClick={() => onCapture(spirit.id)}
                        isLoading={isCapturing}
                        disabled={isCapturing}
                    >
                        Capture
                    </Button>
                </div>
            )}
        </div>
    );
};
