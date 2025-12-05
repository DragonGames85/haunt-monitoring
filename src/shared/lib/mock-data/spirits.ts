import { Spirit } from '@/shared/types/spirit';

export let spirits: Spirit[] = [
    {
        id: '1',
        name: 'Kitsune',
        threatLevel: 'High',
        location: 'Сибуя',
        status: 'Active',
    },
    {
        id: '2',
        name: 'Oni',
        threatLevel: 'Critical',
        location: 'Синдзюку',
        status: 'Active',
    },
    {
        id: '3',
        name: 'Yurei',
        threatLevel: 'Medium',
        location: 'Акихабара',
        status: 'Active',
    },
    {
        id: '4',
        name: 'Tengu',
        threatLevel: 'Low',
        location: 'Харадзюку',
        status: 'Active',
    },
    {
        id: '5',
        name: 'Kappa',
        threatLevel: 'Medium',
        location: 'Уэно',
        status: 'Active',
    },
    {
        id: '6',
        name: 'Nue',
        threatLevel: 'High',
        location: 'Роппонги',
        status: 'Active',
    },
    {
        id: '7',
        name: 'Koro',
        threatLevel: 'Medium',
        location: 'Синагава',
        status: 'Active',
    },
    {
        id: '8',
        name: 'Seika',
        threatLevel: 'High',
        location: 'Куроко',
        status: 'Active',
    },
];

export const getSpirits = () => spirits;
export const setSpirits = (newSpirits: Spirit[]) => {
    spirits = newSpirits;
};
