import { createContext, useContext, useEffect, useState } from "react";
import { getSnacks, getStudents, getOrders } from "../services/api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [snacks, setSnacks] = useState([]);
    const [students, setStudents] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        try {
            setLoading(true);

            const snacksRes = await getSnacks();
            const studentsRes = await getStudents();
            const ordersRes = await getOrders();

            setSnacks(snacksRes || []);
            setStudents(studentsRes || []);
            setOrders(ordersRes || []);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <AppContext.Provider
            value={{ snacks, students, orders, loading, fetchData }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);