import React from 'react';

import styles from './startPage.module.scss';

export default function Home() {
    return (
        <div className={styles.startPage}>
            <main
                className={styles.startMain}
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}
            >
                <a href="/monitoring" className={styles.startLink}>
                    Перейти к мониторингу &gt;&gt;
                </a>
            </main>
        </div>
    );
}
