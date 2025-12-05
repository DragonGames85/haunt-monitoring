'use client';

import { useEffect } from 'react';

import { useQueryClient } from '@tanstack/react-query';

import { Spirit } from '@/entities/spirit/model/types';

export const useSpiritUpdates = () => {
    const queryClient = useQueryClient();

    useEffect(() => {
        const eventSource = new EventSource('/api/spirits/stream');

        eventSource.onmessage = event => {
            try {
                if (event.data.includes('"type":"connected"')) {
                    return;
                }

                const updatedSpirit: Spirit = JSON.parse(event.data);

                queryClient.setQueryData<Spirit[]>(['spirits'], old => {
                    if (!old) return old;
                    return old.map(spirit => (spirit.id === updatedSpirit.id ? updatedSpirit : spirit));
                });
            } catch (error) {
                console.error('Ошибка сообщения', error);
            }
        };

        eventSource.onerror = error => {
            console.error('Ошибка', error);
            eventSource.close();
        };

        return () => {
            eventSource.close();
        };
    }, [queryClient]);
};
