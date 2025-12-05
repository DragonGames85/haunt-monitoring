import { Spirit } from '@/entities/spirit/model/types';

export const captureSpirit = async (id: string): Promise<Spirit> => {
    const response = await fetch(`/api/spirits/${id}/capture`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Не удалось поймать духа');
    }

    const data = await response.json();
    return data;
};
