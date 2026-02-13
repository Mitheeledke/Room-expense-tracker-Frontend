import { useEffect, useState } from "react";
import SettlementTable from "../Components/SettlementTable";
import { apiGet, apiPost } from "../services/api";



export default function Settlement(){
    const [settlements, setSettlements] = useState([]);

    const today = new Date().toISOString().split("T")[0];

    const fetchSettlements = async () => {
        try{
            const data = await apiGet(`/settlements?date=${today}`);
            setSettlements(data);
        }catch(error){
            console.error("Error fetching settlements: ", error);
        }
    };

    const closeMonth = async () =>{
        try{
            await apiPost("/months/close", {date: today});
            alert("Month closed successfully");
            fetchSettlements();
        }catch(error){
            alert("Error closing month: " + error.message);
        }   
    };

    useEffect(() => {
        fetchSettlements();
    }, []);

    return (
        <div>
            <h2>Settlements for {today}</h2>
            <button onClick={fetchSettlements}> Refresh </button>
            <button onClick={closeMonth}> Close Month</button>
            <SettlementTable settlements={settlements} />
        </div>
    );
}