import { createContext, useContext, useState } from "react";

export interface ContextType {
  orders: any[];
  setOrders: React.Dispatch<React.SetStateAction<any[]>>;

  inventory: any[]; 
  setInventory: React.Dispatch<React.SetStateAction<any[]>>;

  subscriptions: any[];
  setSubscriptions: React.Dispatch<React.SetStateAction<any[]>>;

  transactions: any[];
  setTransactions: React.Dispatch<React.SetStateAction<any[]>>;
}

const Context = createContext<ContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);

  return (
    <Context.Provider
      value={{
        orders,
        setOrders,
        inventory,
        setInventory,
        subscriptions,
        setSubscriptions,
        transactions,
        setTransactions,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};
