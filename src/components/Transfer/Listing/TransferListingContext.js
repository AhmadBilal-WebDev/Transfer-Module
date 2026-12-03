"use client";
import { useEffect, useCallback, useRef } from "react";
import { createContext, useContext, useState, useMemo } from "react";
const TransferListContext = createContext();
import { ConvertPrice } from "@/components/Currency/ConvertPrice";
import { useCurrency } from "@/util/currency";

export function TransferListProvider({ children, transfers, searchKey = "" }) {
    const [convertedTransfers, setConvertedTransfers] = useState([]);
    const [search, setSearch] = useState(null);
    const { currency, rates } = useCurrency();
    
    // Filter states
    const [vehicleCategory, setVehicleCategory] = useState([]);
    const [transmissionType, setTransmissionType] = useState([]);
    const [passengerCapacity, setPassengerCapacity] = useState([]);
    const [luggageCapacity, setLuggageCapacity] = useState([]);
    const [sort, setSort] = useState("price-asc");
    
    // Price range states
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(0);
    const [resetPrice, setResetPrice] = useState(0);
    const [priceRange, setPriceRange] = useState([0, 0]);
    
    // Infinite scroll — show 10 at a time
    const [visibleCount, setVisibleCount] = useState(10);
    const itemsPerPage = 10;
    const setCurrentPage = () => setVisibleCount(itemsPerPage);
    
    // Available options
    const [vehicleNames, setVehicleNames] = useState([]);
    const [availableCategories, setAvailableCategories] = useState([]);
    const [availableTransmissions, setAvailableTransmissions] = useState([]);

    // Track results identity so a new search clears filters (currency change does not)
    const prevTransfersRef = useRef(null);
    const prevSearchKeyRef = useRef(searchKey);
    const priceBoundsRef = useRef({ min: 0, max: 0 });

    const clearFiltersForNewSearch = useCallback((nextMin, nextMax) => {
        setSearch(null);
        setVehicleCategory([]);
        setTransmissionType([]);
        setPassengerCapacity([]);
        setLuggageCapacity([]);
        setSort("price-asc");
        setPriceRange([nextMin, nextMax]);
        setResetPrice((n) => n + 1);
        setVisibleCount(itemsPerPage);
    }, [itemsPerPage]);

    // New modify-search / URL query → wipe filters even if transfers array is reused
    useEffect(() => {
        if (prevSearchKeyRef.current === searchKey) return;
        prevSearchKeyRef.current = searchKey;
        clearFiltersForNewSearch(
            priceBoundsRef.current.min,
            priceBoundsRef.current.max
        );
    }, [searchKey, clearFiltersForNewSearch]);

    // Convert transfers prices to selected currency
    useEffect(() => {
        const isNewSearchResults = prevTransfersRef.current !== transfers;
        prevTransfersRef.current = transfers;

        if (transfers && transfers.length > 0) {
            const transferListNew = transfers.map((item) => {
                const { newcurrency, newprice } = ConvertPrice(
                    item.fare, 
                    item.currency, 
                    currency, 
                    rates
                );
                return {
                    ...item,
                    convertedCurrency: newcurrency,
                    convertedPrice: newprice,
                };
            });

            const prices = transferListNew.map((t) => t?.convertedPrice);
            const min = Math.min(...prices);
            const max = Math.max(...prices);
            const prevBounds = priceBoundsRef.current;
            priceBoundsRef.current = { min, max };
            setMinPrice(min);
            setMaxPrice(max);

            if (isNewSearchResults) {
                // New search / new results → wipe active filters
                clearFiltersForNewSearch(min, max);
            } else {
                // Currency-only update: keep filters, clamp price to new bounds
                setPriceRange((prev) => {
                    const prevIsUnset =
                        !Array.isArray(prev) ||
                        prev[1] <= 0 ||
                        (prev[0] === 0 && prev[1] === 0);
                    const prevWasFullSpan =
                        !prevIsUnset &&
                        Math.abs(prev[0] - prevBounds.min) < 0.001 &&
                        Math.abs(prev[1] - prevBounds.max) < 0.001;
                    if (
                        prevIsUnset ||
                        prevWasFullSpan ||
                        (prevBounds.min === 0 && prevBounds.max === 0)
                    ) {
                        return [min, max];
                    }
                    const low = Math.min(Math.max(prev[0], min), max);
                    const high = Math.min(Math.max(prev[1], min), max);
                    return [Math.min(low, high), Math.max(low, high)];
                });
            }

            // Extract unique values for filters
            const nextVehicleNames = [...new Set(transferListNew.map((t) => t.vehicle_details?.name))];
            const categories = [...new Set(transferListNew.map((t) => t.vehiclecategory?.name))];
            const transmissions = [
                ...new Set(
                    transferListNew
                        .map((t) => t.vehicle_details?.transmission_type)
                        .filter((value) => typeof value === 'string' && value.trim().length > 0)
                        .map((value) => value.trim())
                ),
            ];

            setVehicleNames(nextVehicleNames);
            setAvailableCategories(categories);
            setAvailableTransmissions(transmissions);
            if (transmissions.length === 0) {
                setTransmissionType([]);
            }
            setConvertedTransfers(transferListNew);
        } else {
            setConvertedTransfers([]);
            setAvailableTransmissions([]);
            setTransmissionType([]);
            priceBoundsRef.current = { min: 0, max: 0 };
            if (isNewSearchResults) {
                clearFiltersForNewSearch(0, 0);
            }
        }
    }, [transfers, rates, currency, clearFiltersForNewSearch]);

    const resetFilters = () => {
        setSearch(null);
        setVehicleCategory([]);
        setTransmissionType([]);
        setPassengerCapacity([]);
        setLuggageCapacity([]);
        setSort("price-asc");
        setPriceRange([minPrice, maxPrice]);
        setResetPrice((n) => n + 1);
        setVisibleCount(itemsPerPage);
    };

    const filteredTransfers = useMemo(() => {
        let result = [...convertedTransfers];

        // Search by vehicle name
        if (search !== null && search !== '') {
            result = result.filter((t) =>
                t.vehicle_details?.name?.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Price filter
        result = result.filter(
            (t) => t.convertedPrice >= priceRange[0] && t.convertedPrice <= priceRange[1]
        );

        // Vehicle Category filter
        if (vehicleCategory.length > 0) {
            result = result.filter((t) =>
                vehicleCategory.includes(t.vehiclecategory?.name)
            );
        }

        // Transmission Type filter
        if (transmissionType.length > 0) {
            result = result.filter((t) =>
                transmissionType.includes(t.vehicle_details?.transmission_type)
            );
        }

        // Passenger Capacity filter
        if (passengerCapacity.length > 0) {
            result = result.filter((t) => {
                const capacity = t.vehicle_details?.passenger_capacity;
                return passengerCapacity.some(range => {
                    if (range === '1-4') return capacity >= 1 && capacity <= 4;
                    if (range === '5-7') return capacity >= 5 && capacity <= 7;
                    if (range === '8-12') return capacity >= 8 && capacity <= 12;
                    if (range === '12+') return capacity > 12;
                    return false;
                });
            });
        }

        // Luggage Capacity filter
        if (luggageCapacity.length > 0) {
            result = result.filter((t) => {
                const capacity = t.vehicle_details?.luggage_capacity;
                return luggageCapacity.some(range => {
                    if (range === '1-2') return capacity >= 1 && capacity <= 2;
                    if (range === '3-4') return capacity >= 3 && capacity <= 4;
                    if (range === '5-6') return capacity >= 5 && capacity <= 6;
                    if (range === '6+') return capacity > 6;
                    return false;
                });
            });
        }
        // Sort
        if (sort === "price-asc") result.sort((a, b) => a?.convertedPrice - b?.convertedPrice);
        if (sort === "price-desc") result.sort((a, b) => b?.convertedPrice - a?.convertedPrice);
        if (sort === "name-asc") result.sort((a, b) => a.vehicle_details?.name?.localeCompare(b.vehicle_details?.name));

        return result;
    }, [convertedTransfers, search, priceRange, vehicleCategory, transmissionType, passengerCapacity, luggageCapacity, sort]);

    // Reset loaded count whenever the filtered list changes
    useEffect(() => {
        setVisibleCount(itemsPerPage);
    }, [filteredTransfers]);

    const totalPages = Math.ceil(filteredTransfers.length / itemsPerPage) || 1;
    const currentPage = Math.ceil(visibleCount / itemsPerPage) || 1;
    const hasMore = visibleCount < filteredTransfers.length;

    const paginatedTransfers = useMemo(() => {
        return filteredTransfers.slice(0, visibleCount);
    }, [filteredTransfers, visibleCount]);

    const loadMore = useCallback(() => {
        setVisibleCount((prev) =>
            Math.min(prev + itemsPerPage, filteredTransfers.length)
        );
    }, [filteredTransfers.length]);

    return (
        <TransferListContext.Provider
            value={{
                transfers: paginatedTransfers,
                totalTransfers: filteredTransfers.length,
                allTransferCount: convertedTransfers.length,
                setSearch,
                setPriceRange,
                setVehicleCategory,
                setTransmissionType,
                setPassengerCapacity,
                setLuggageCapacity,
                setSort,
                totalPages,
                currentPage,
                setCurrentPage,
                itemsPerPage,
                hasMore,
                loadMore,
                visibleCount,
                minPrice,
                maxPrice,
                sort,
                vehicleCategory,
                transmissionType,
                passengerCapacity,
                luggageCapacity,
                search,
                priceRange,
                vehicleNames,
                availableCategories,
                availableTransmissions,
                resetPrice,
                resetFilters,
            }}
        >
            {children}
        </TransferListContext.Provider>
    );
}

export function useTransferList() {
    return useContext(TransferListContext);
}
