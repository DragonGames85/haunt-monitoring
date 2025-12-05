import React from 'react';

import { SpiritList } from '@/widgets/spirit-list/ui/SpiritList/SpiritList';

import styles from './page.module.scss';

export default function MonitoringPage() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1 className={styles.title}>Система мониторинга аномалий</h1>
                <p className={styles.subtitle}>Отслеживание духовной энергии в реальном времени</p>
            </header>
            <main className={styles.main}>
                <SpiritList />
            </main>
        </div>
    );
}
