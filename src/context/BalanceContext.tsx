"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Transaction = {
    id: string;
    name: string;
    amount: string; // Formatted string like "-$20.00" or "+$50.00"
    date: string;
    image?: string;
    isPositive?: boolean;
};

type BalanceContextType = {
    balance: number;
    transactions: Transaction[];
    addCash: (amount: number) => void;
    pay: (amount: number, recipientName: string, recipientImage?: string) => void;
    formatCurrency: (val: number) => string;
    setBalance: (amount: number) => void;
};

const BalanceContext = createContext<BalanceContextType | undefined>(undefined);

export function BalanceProvider({ children }: { children: ReactNode }) {
    // Initial Balance Mock
    const [balance, setBalance] = useState(8432.54);

    const [transactions, setTransactions] = useState<Transaction[]>([
        { id: '1', name: 'Uber Limit', date: 'Yesterday', amount: '-$24.50', image: 'https://logo.clearbit.com/uber.com' },
        { id: '2', name: 'Starbucks', date: 'Friday', amount: '-$5.60', image: 'https://logo.clearbit.com/starbucks.com' },
        { id: '3', name: 'John Doe', date: 'Thursday', amount: '+$50.00', isPositive: true },
        { id: '4', name: 'Netflix', date: 'Wednesday', amount: '-$15.99', image: 'https://logo.clearbit.com/netflix.com' },
        { id: '5', name: 'Apple Services', date: 'Tuesday', amount: '-$2.99', image: 'https://logo.clearbit.com/apple.com' },
    ]);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(val);
    };

    const addCash = (amount: number) => {
        setBalance((prev) => prev + amount);
        const newTx: Transaction = {
            id: Date.now().toString(),
            name: 'Cash Added',
            amount: `+${formatCurrency(amount)}`,
            date: 'Just now',
            isPositive: true,
        };
        setTransactions((prev) => [newTx, ...prev]);
    };

    const pay = (amount: number, recipientName: string, recipientImage?: string) => {
        setBalance((prev) => prev - amount);
        const newTx: Transaction = {
            id: Date.now().toString(),
            name: recipientName,
            amount: `-${formatCurrency(amount)}`,
            date: 'Just now',
            image: recipientImage,
        };
        setTransactions((prev) => [newTx, ...prev]);
    };

    return (
        <BalanceContext.Provider value={{ balance, transactions, addCash, pay, formatCurrency, setBalance }}>
            {children}
        </BalanceContext.Provider>
    );
}

export function useBalance() {
    const context = useContext(BalanceContext);
    if (context === undefined) {
        throw new Error('useBalance must be used within a BalanceProvider');
    }
    return context;
}
