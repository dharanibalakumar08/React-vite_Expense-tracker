export default function Balance({ transactions }) {
  const total = transactions.reduce(
    (sum, tx) => sum + tx.amount,
    0
  );

  return (
    <div className="balance">
      <h3>Current Balance</h3>
      <h2>₹ {total}</h2>
    </div>
  );
}
