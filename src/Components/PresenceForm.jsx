import { useState } from "react";
import {apiPost} from "../services/api";


export default function PresenceForm({ refreshPresence}){
    const [userId, setUserId] = useState("");
    const [absentFrom, setAbsentFrom] = useState("");
    const [absentTo, setAbsentTo] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            userId : parseInt(userId),
            absentFrom,
            absentTo,
        };

        try{
            await apiPost("/presence", data);
            alert("Presence marked Successfully");
            refreshPresence();
        } catch( error){
            alert("Error marking presence: " + error.message);
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <h3>Mark Presence</h3>

            <input 
                type = "number"
                placeholder="User Id"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
            />

            <input
                type = "date"
                placeholder="Absent From"
                value={absentFrom}
                onChange={(e) => setAbsentFrom(e.target.value)}
                required
            />

            <input
                type="date"
                placeholder="Absent To"
                value={absentTo}
                onChange={(e) => setAbsentTo(e.target.value)}
                required
            />

            <button type="submit"> Submit </button>
            
        </form>
    )
}
