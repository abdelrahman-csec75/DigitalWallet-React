export type TransactionType = 'Send' | 'Receive' | 'Withdraw' | 'Payment';

export interface Transaction {
    id: string;
    type: TransactionType;
    amount: number;
    date: string;
    time: string;
    status: 'Completed' | 'Pending' | 'Failed';
    counterparty: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    balance: number;
}
