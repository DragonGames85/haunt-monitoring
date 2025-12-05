import { NextResponse } from 'next/server';

import { getSpirits, setSpirits } from '@/shared/lib/mock-data/spirits';
import { Spirit, ThreatLevel } from '@/shared/types/spirit';

const threatLevels: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical'];

export async function GET(request: Request) {
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
        async start(controller) {
            const sendUpdate = () => {
                const spirits = getSpirits();
                const activeSpirits = spirits.filter(s => s.status === 'Active');

                if (activeSpirits.length === 0) {
                    return;
                }

                const randomSpirit = activeSpirits[Math.floor(Math.random() * activeSpirits.length)];

                const currentLevel = randomSpirit.threatLevel;
                const availableLevels = threatLevels.filter(level => level !== currentLevel);
                const newLevel = availableLevels[Math.floor(Math.random() * availableLevels.length)];

                const updatedSpirit: Spirit = {
                    ...randomSpirit,
                    threatLevel: newLevel,
                };

                const updatedSpirits = spirits.map(s => (s.id === updatedSpirit.id ? updatedSpirit : s));
                setSpirits(updatedSpirits);

                const data = JSON.stringify(updatedSpirit);
                controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            };

            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'connected' })}\n\n`));

            const interval = setInterval(sendUpdate, 5000);

            request.signal.addEventListener('abort', () => {
                clearInterval(interval);
                controller.close();
            });
        },
    });

    return new NextResponse(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            Connection: 'keep-alive',
        },
    });
}
