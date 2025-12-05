'use client';

import React from 'react';

import { QueryClientProvider } from '@tanstack/react-query';

import { queryClient } from '@/shared/lib/api/client';
import { NotificationContainer } from '@/shared/ui/NotificationContainer/NotificationContainer';

export const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <QueryClientProvider client={queryClient}>
            <NotificationContainer>{children}</NotificationContainer>
        </QueryClientProvider>
    );
};
