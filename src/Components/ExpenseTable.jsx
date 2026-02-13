export default function ExpenseTable({expenses}){
    return (
        <div>
            <h3>Expense List</h3>
            <table border="1">
                <thead>
                    <tr>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Paid By</th>
                    </tr>
                </thead>
                <tbody>
                    {expenses.map((exp) => (
                        <tr key={exp.expenseId}>
                            <td>{exp.amount}</td>
                            <td>{exp.expenseType}</td>
                            <td>{exp.category}</td>
                            <td>{exp.expenseDate}</td>
                            <td>{exp.paidBy}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}