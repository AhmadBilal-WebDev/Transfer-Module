import { NextResponse } from 'next/server';
import { getMapsApiKey } from '@/lib/get-maps-api-key';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const input = searchParams.get('input');

    if (!input) {
        return NextResponse.json({ error: 'Input is required' }, { status: 400 });
    }

    const types = searchParams.get('types');

    try {
        const apiKey = await getMapsApiKey();
        const params = new URLSearchParams({
            input,
            key: apiKey,
        });
        if (types) {
            params.set('types', types);
        }

        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/autocomplete/json?${params.toString()}`
        );

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching autocomplete:', error);
        return NextResponse.json({ error: 'Failed to fetch autocomplete' }, { status: 500 });
    }
}
