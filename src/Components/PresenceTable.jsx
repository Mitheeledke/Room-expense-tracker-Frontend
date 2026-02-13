export default function PresenceTable({ Presences}){
    return(
        <div>
            <h3>Presence Table</h3>
            <table border="2">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>From</th>
                        <th>To</th>
                    </tr>
                </thead>
                <tbody>
                    {Presences.map((p) =>(
                        <tr key = {p.presenceId}>
                            <td>{p.userName}</td>
                            <td>{p.absentFrom}</td>
                            <td>{p.absentTo}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}