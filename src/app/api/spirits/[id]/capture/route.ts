import { NextResponse } from 'next/server';

import { getSpirits, setSpirits } from '@/shared/lib/mock-data/spirits';
import { spiritSchema } from '@/shared/lib/zod/spirit-schema';
import { Spirit } from '@/shared/types/spirit';

export async function POST(request: Request, { params }: { params: { id: string } }) {
    try {
        const { id } = params;
        const spirits = getSpirits();

        if (Math.random() < 0.3) {
            return NextResponse.json({ message: 'Ошибка захвата: Дух оказал сопротивление' }, { status: 500 });
        }

        const spirit = spirits.find(s => s.id === id);

        if (!spirit) {
            return NextResponse.json({ message: 'Дух не найден' }, { status: 404 });
        }

        if (spirit.status === 'Captured') {
            return NextResponse.json({ message: 'Дух уже пойман' }, { status: 400 });
        }

        const updatedSpirit: Spirit = {
            ...spirit,
            status: 'Captured',
        };

        const updatedSpirits = spirits.map(s => (s.id === id ? updatedSpirit : s));
        setSpirits(updatedSpirits);

        const validated = spiritSchema.parse(updatedSpirit);
        return NextResponse.json(validated);
    } catch (error) {
        return NextResponse.json({ message: 'Внутренняя ошибка сервера' }, { status: 500 });
    }
}
