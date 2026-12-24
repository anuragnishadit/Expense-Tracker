function ExpenseItem({ item, onDelete }) {
  return (
    <div className="expense-item">
      <span className="expense-title">{item.title}</span>
      <span className="expense-amount">{item.amount.toFixed(2)}</span>
      <button onClick={() => onDelete(item.id)}>❌</button>
    </div>
  )
}

export default ExpenseItem
