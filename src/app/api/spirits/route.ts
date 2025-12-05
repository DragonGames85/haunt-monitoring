import { NextResponse } from 'next/server';

import { getSpirits } from '@/shared/lib/mock-data/spirits';
import { spiritsResponseSchema } from '@/shared/lib/zod/spirit-schema';

export async function GET() {
    try {
        const mockSpirits = getSpirits();
        const validated = spiritsResponseSchema.parse(mockSpirits);
        return NextResponse.json(validated);
    } catch (error) {
        return NextResponse.json({ error: 'Неверный формат данных' }, { status: 500 });
    }
}
