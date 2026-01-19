export default function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="list">
      <h3>Transaction History</h3>

      {transactions.length === 0 && <p>No transactions yet</p>}

      {transactions.map(tx => (
        <div key={tx.id} className="item">
          <span>{tx.text}</span>
          <span>₹ {tx.amount}</span>
          <button onClick={() => deleteTransaction(tx.id)}>❌</button>
        </div>
      ))}
    </div>
  );
}
