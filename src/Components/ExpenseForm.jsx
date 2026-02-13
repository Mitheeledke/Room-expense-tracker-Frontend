import {useState} from "react";
import { apiPost } from "../services/api";

export default function ExpenseForm({refreshExpenses}){
    const [amount, setAmount] = useState("");
    const [expenseType, setExpenseType] = useState("VARIABLE");
    const [category, setCategory] = useState("");
    const [expenseDate, setExpenseDate] = useState("");
    const [paidByUserId, setPaidByUserId] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data ={
            amount: parseFloat(amount),
            expenseType,
            category,
            expenseDate,
            paidByUserId: parseInt(paidByUserId)
        };
        
        try{
            await apiPost("/expenses",data);
            alert("Expense added successfully!");
            refreshExpenses();
        }catch(error){
            alert("Failed to add expense: " + error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Add New Expense</h3>
            <input 
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
            /> 
            <select 
                value={expenseType}
                onChange ={(e) => setExpenseType(e.target.value)}
                >
                <option value = "FIXED">FIXED</option>
                <option value = "VARIABLE"> VARIABLE</option>
                {/* <option value = "PERSONAL"> PERSONAL</option> */}
            </select>

            <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
            />
           

            <input
                type="date"
                value={expenseDate}
                onChange={(e) => setExpenseDate(e.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Paid By user ID"
                value={paidByUserId}
                onChange={(e) => setPaidByUserId(e.target.value)}
                required
            />

            <button type="submit"> Add Expense </button>
        </form>
    );
}