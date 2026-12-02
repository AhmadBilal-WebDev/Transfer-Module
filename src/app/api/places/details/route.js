import { NextResponse } from 'next/server';
import { getMapsApiKey } from '@/lib/get-maps-api-key';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const placeId = searchParams.get('place_id');

    if (!placeId) {
        return NextResponse.json({ error: 'Place ID is required' }, { status: 400 });
    }

    try {
        const apiKey = await getMapsApiKey();
        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=formatted_address,geometry,address_components,name&key=${apiKey}`
        );

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching place details:', error);
        return NextResponse.json({ error: 'Failed to fetch place details' }, { status: 500 });
    }
}
