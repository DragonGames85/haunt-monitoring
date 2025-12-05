'use client';

import React from 'react';

import { useQuery } from '@tanstack/react-query';

import { Spirit } from '@/entities/spirit/model/types';
import { SpiritCard } from '@/entities/spirit/ui/SpiritCard/SpiritCard';

import { useCaptureSpirit } from '@/features/capture-spirit/model/use-capture-spirit';
import { useSpiritUpdates } from '@/features/real-time-updates/model/use-spirit-updates';

import styles from './SpiritList.module.scss';

const fetchSpirits = async (): Promise<Spirit[]> => {
    const response = await fetch('/api/spirits');
    if (!response.ok) {
        throw new Error('Духов нет');
    }
    const data = await response.json();
    return data;
};

export const SpiritList: React.FC = () => {
    const {
        data: spirits = [],
        isLoading,
        error,
    } = useQuery({
        queryKey: ['spirits'],
        queryFn: fetchSpirits,
        refetchInterval: false,
    });

    const captureMutation = useCaptureSpirit();
    useSpiritUpdates();

    const handleCapture = (id: string) => {
        captureMutation.mutate(id);
    };

    if (isLoading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Загрузка данных о духах...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.error}>
                <p>Ошибка загрузки данных: {(error as Error).message}</p>
            </div>
        );
    }

    return (
        <div className={styles.list}>
            {spirits.length === 0 ? (
                <div className={styles.empty}>
                    <p>Нет активных духов</p>
                </div>
            ) : (
                spirits.map(spirit => (
                    <SpiritCard
                        key={spirit.id}
                        spirit={spirit}
                        onCapture={handleCapture}
                        isCapturing={captureMutation.isPending && captureMutation.variables === spirit.id}
                    />
                ))
            )}
        </div>
    );
};
