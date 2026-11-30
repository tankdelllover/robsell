import { createContext, useContext, useState } from "react";

export const AVAILABLE_YEARS = [
    2026,
    2025,
    2024,
    2023,
    2022,
    2021,
    2020,
    2019,
    2018,
    2017,
    2016,
    2015,
    2014
];

const YearContext = createContext();

export function YearProvider({ children }) {

    const [year, setYear] = useState(AVAILABLE_YEARS[0]);

    return (
        <YearContext.Provider value={{ year, setYear }}>
            {children}
        </YearContext.Provider>
    );
}

export function useYear() {
    return useContext(YearContext);
}