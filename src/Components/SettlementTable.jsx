export default function SettlementTable({ settlements}){
    return (
        <div>
            <table border={2}>
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Paid</th>
                        <th>Fixed Share</th>
                        <th>Variable Share</th>
                        <th>Total Share</th>
                        <th>Net Balance</th>
                    </tr>
                </thead>

                <tbody>
                    {settlements.map((s) => (
                        <tr key={s.userId}>
                            <td>{s.userName}</td>
                            <td>{s.paidAmount}</td>
                            <td>{s.fixedShare}</td>
                            <td>{s.variableAmount}</td>
                            <td>{s.totalShare}</td>
                            <td>{s.netBalance > 0
                                ? `Recieves ${s.netBalance}` 
                                : `Pays ${Math.abs(s.netBalance)}`}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}