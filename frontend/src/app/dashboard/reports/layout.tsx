'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Raporty są wyłączone w całym Dolapp (super admin, admin, kierownik, pracownik).
// Każdy adres /dashboard/reports/... przekierowuje na panel główny i niczego nie pokazuje.
export default function ReportsLayout() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/dashboard');
    }, [router]);

    return null;
}
