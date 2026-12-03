'use client';

import React, { useMemo, useState } from 'react';
import { FaMapLocationDot, FaLocationDot } from 'react-icons/fa6';
import {
    buildMapsPreviewSrc,
    buildKeylessMapsEmbedSrc,
} from '@/lib/maps-preview-url';
import styles from './TransferRouteMap.module.css';

export default function TransferRouteMap({ searchParams /* , transferCount = 0 */ }) {
    const [previewFailed, setPreviewFailed] = useState(false);

    const fromLat = searchParams?.pickupLatitude ?? searchParams?.fromLat;
    const fromLng = searchParams?.pickupLongitude ?? searchParams?.fromLng;
    const toLat = searchParams?.dropoffLatitude ?? searchParams?.toLat;
    const toLng = searchParams?.dropoffLongitude ?? searchParams?.toLng;

    const pickupLocation = searchParams?.pickupLocation?.trim() || '';
    const dropoffLocation = searchParams?.dropoffLocation?.trim() || '';

    const hasRouteCoords = Boolean(fromLat && fromLng && toLat && toLng);
    const hasPickupOnly = Boolean(fromLat && fromLng);
    const hasCoords = hasRouteCoords || hasPickupOnly;

    const previewOpts = useMemo(() => {
        if (hasRouteCoords) {
            return {
                mode: 'directions',
                originLat: fromLat,
                originLng: fromLng,
                destLat: toLat,
                destLng: toLng,
                w: 640,
                h: 360,
            };
        }
        if (hasPickupOnly) {
            return {
                mode: 'view',
                lat: fromLat,
                lng: fromLng,
                zoom: 14,
                w: 640,
                h: 360,
            };
        }
        return null;
    }, [hasRouteCoords, hasPickupOnly, fromLat, fromLng, toLat, toLng]);

    const mapSrc = previewOpts ? buildMapsPreviewSrc(previewOpts) : null;
    const fallbackSrc = previewOpts ? buildKeylessMapsEmbedSrc(previewOpts) : null;

    return (
        <div className={styles.wrapper}>
            <div className={styles.mapCard}>
                {hasCoords && mapSrc && !previewFailed ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={mapSrc}
                        alt="Transfer route map"
                        className={styles.mapFrame}
                        loading="lazy"
                        decoding="async"
                        onError={() => setPreviewFailed(true)}
                    />
                ) : hasCoords && fallbackSrc ? (
                    <iframe
                        src={fallbackSrc}
                        title="Transfer route map"
                        className={styles.mapFrame}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                ) : (
                    <div className={styles.emptyState}>
                        <FaMapLocationDot />
                        <span>Map preview unavailable</span>
                    </div>
                )}

                {(pickupLocation || dropoffLocation) && (
                    <div className={styles.locationBar}>
                        {pickupLocation && (
                            <div className={styles.locationItem}>
                                <FaLocationDot className={styles.locationIconPickup} aria-hidden="true" />
                                <span className={styles.locationText} title={pickupLocation}>
                                    {pickupLocation}
                                </span>
                            </div>
                        )}
                        {dropoffLocation && (
                            <div className={styles.locationItem}>
                                <FaLocationDot className={styles.locationIconDropoff} aria-hidden="true" />
                                <span className={styles.locationText} title={dropoffLocation}>
                                    {dropoffLocation}
                                </span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
