
export function calculateTotalSpent(expenses) {
  return expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  )
}

export function calculateEqualShare(totalSpent, memberCount) {
  if (memberCount === 0) return 0

  return totalSpent / memberCount
}

export function calculateBalances(members, expenses) {
  const totalSpent = calculateTotalSpent(expenses)
  const equalShare = calculateEqualShare(totalSpent, members.length)

  return members.map(member => {
    const totalPaid = expenses
      .filter(expense => expense.paidBy === member)
      .reduce((total, expense) => total + expense.amount, 0)

    return {
      name: member,
      totalPaid,
      equalShare,
      balance: totalPaid - equalShare,
    }
  })
}
