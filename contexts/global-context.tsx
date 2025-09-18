import React, { createContext, useState } from "react";

type GlobalContextType = {
    balance: number
    setBalance: React.Dispatch<React.SetStateAction<number>>
}

const GlobalContext = createContext<GlobalContextType | null>(null)

export const GlobalContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [balance, setBalance] = useState<number>(360.99);
    return (
        <GlobalContext.Provider value={{ balance, setBalance }}>
            {children}
        </GlobalContext.Provider>
    )
}

export const useGlobalContext = () => {
    const context = React.useContext(GlobalContext);
    if (!context) {
        throw new Error('useGlobalContext must be used within a GlobalContextProvider');
    }
    return context;
}