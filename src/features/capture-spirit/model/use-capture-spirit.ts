'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useNotification } from '@/shared/ui/NotificationContainer/NotificationContainer';

import { Spirit } from '@/entities/spirit/model/types';

import { captureSpirit } from '../api/capture-spirit';

export const useCaptureSpirit = () => {
    const queryClient = useQueryClient();
    const { showNotification } = useNotification();

    return useMutation({
        mutationFn: captureSpirit,
        onMutate: async spiritId => {
            await queryClient.cancelQueries({ queryKey: ['spirits'] });

            const previousSpirits = queryClient.getQueryData<Spirit[]>(['spirits']);

            queryClient.setQueryData<Spirit[]>(['spirits'], old => {
                if (!old) return old;
                return old.map(spirit =>
                    spirit.id === spiritId ? { ...spirit, status: 'Captured' as const } : spirit,
                );
            });

            return { previousSpirits };
        },
        onError: (error, spiritId, context) => {
            if (context?.previousSpirits) {
                queryClient.setQueryData(['spirits'], context.previousSpirits);
            }
            showNotification(`Не удалось поймать духа: ${error.message}`, 'error');
        },
        onSuccess: () => {
            showNotification('Дух успешно пойман!', 'success');
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['spirits'] });
        },
    });
};
