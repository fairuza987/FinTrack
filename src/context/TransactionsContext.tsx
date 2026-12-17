
import * as SQLite from 'expo-sqlite';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

export type Transaction = {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
};

type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
};

const initialTransactions: Transaction[] = [
  {
    id: '1',
    title: 'Salary',
    category: 'Salary',
    amount: 4500,
    type: 'income',
    date: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Groceries',
    category: 'Food',
    amount: 120.50,
    type: 'expense',
    date: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Electricity Bill',
    category: 'Utilities',
    amount: 85,
    type: 'expense',
    date: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Freelance Work',
    category: 'Freelance',
    amount: 650,
    type: 'income',
    date: new Date().toISOString(),
  },
];

const TransactionContext =
  createContext<TransactionContextType | undefined>(undefined);

export function TransactionsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  const dbRef = useRef<SQLite.SQLiteDatabase | null>(null);

  useEffect(() => {
    let mounted = true;

    async function initializeDatabase() {
      try {
        const db = await SQLite.openDatabaseAsync('fintrack.db');

        await db.execAsync(`
          CREATE TABLE IF NOT EXISTS transactions (
            id TEXT PRIMARY KEY NOT NULL,
            title TEXT NOT NULL,
            category TEXT NOT NULL,
            amount REAL NOT NULL,
            type TEXT NOT NULL,
            date TEXT NOT NULL
          );
        `);

        let savedTransactions =
          await db.getAllAsync<Transaction>(
            'SELECT * FROM transactions ORDER BY date DESC'
          );

        // Add sample transactions only when the database is empty.
        if (savedTransactions.length === 0) {
          for (const transaction of initialTransactions) {
            await db.runAsync(
              `INSERT INTO transactions
              (id, title, category, amount, type, date)
              VALUES (?, ?, ?, ?, ?, ?)`,
              transaction.id,
              transaction.title,
              transaction.category,
              transaction.amount,
              transaction.type,
              transaction.date
            );
          }

          savedTransactions =
            await db.getAllAsync<Transaction>(
              'SELECT * FROM transactions ORDER BY date DESC'
            );
        }

        if (mounted) {
          dbRef.current = db;
          setTransactions(savedTransactions);
        }
      } catch (error) {
        console.error('Database initialization failed:', error);
      }
    }

    initializeDatabase();

    return () => {
      mounted = false;
    };
  }, []);

  const addTransaction = (transaction: Transaction) => {
    const db = dbRef.current;

    if (!db) {
      console.error('Database is not ready yet.');
      return;
    }

    void (async () => {
      try {
        await db.runAsync(
          `INSERT INTO transactions
          (id, title, category, amount, type, date)
          VALUES (?, ?, ?, ?, ?, ?)`,
          transaction.id,
          transaction.title,
          transaction.category,
          transaction.amount,
          transaction.type,
          transaction.date
        );

        setTransactions((previous) => [
          transaction,
          ...previous,
        ]);
      } catch (error) {
        console.error('Could not save transaction:', error);
      }
    })();
  };

  const deleteTransaction = (id: string) => {
    const db = dbRef.current;

    if (!db) {
      console.error('Database is not ready yet.');
      return;
    }

    void (async () => {
      try {
        await db.runAsync(
          'DELETE FROM transactions WHERE id = ?',
          id
        );

        setTransactions((previous) =>
          previous.filter((item) => item.id !== id)
        );
      } catch (error) {
        console.error('Could not delete transaction:', error);
      }
    })();
  };

  return (
    <TransactionContext.Provider
      value={{ transactions, addTransaction, deleteTransaction }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      'useTransactions must be used inside TransactionsProvider'
    );
  }

  return context;
}
