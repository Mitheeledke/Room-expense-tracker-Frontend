import { useEffect, useState } from "react";
import { apiGet } from "../services/api";
import ExpenseForm from "../Components/ExpenseForm";
import ExpenseTable from "../Components/ExpenseTable";


export default function Expenses(){

    const [expenses, setExpenses] = useState([]);

    const fetchExpenses = async() =>{
        try{
            const today = new Date().toISOString().split('T')[0];
            const data = await apiGet(`/expenses/month?date=${today}`);
            setExpenses(data);
        }catch(error){
            console.error("Error fetching expenses:", error);
        }
    };

    useEffect(() =>{
        fetchExpenses();
    }, []);

    return (
        <div>
            <h2>Expenses Page</h2>
            <ExpenseForm refreshExpenses={fetchExpenses} />
            <ExpenseTable expenses={expenses}/>
        </div>
    );
}