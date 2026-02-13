
import { useEffect, useState } from "react";
import PresenceForm from "../Components/PresenceForm";
import PresenceTable from "../Components/PresenceTable";
import { apiGet } from "../services/api";

export default function Presence(){
    const [presences, setPresences] = useState([]);

    const fetchPresences = async () => {
        try{
            const today = new Date().toISOString().split("T")[0];
            const data = await apiGet(`/presence?date=${today}`);
            setPresences(data);
        }catch(error){
            console.error("Error fetching presences: ", error);
        }
    };

    useEffect(() => {
        fetchPresences();
    }, []);

    return (
        <div>
            <h2>Presence Page</h2>
            <PresenceForm refreshPresence={fetchPresences} />
            <PresenceTable Presences = {presences} />
        </div>
    );
}