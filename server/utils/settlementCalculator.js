const toCents = (amount) => {
  const numericAmount = Number(amount)

  if (!Number.isFinite(numericAmount) || numericAmount < 0) {
    throw new Error('Expense amounts must be valid non-negative numbers')
  }

  return Math.round(numericAmount * 100)
}

export const calculateSettlementSummary = (members, expenses) => {
  if (!Array.isArray(members) || members.length === 0) {
    throw new Error('At least one group member is required')
  }

  if (!Array.isArray(expenses)) {
    throw new Error('Expenses must be an array')
  }

  const normalizedMembers = members.map(member => {
    if (typeof member !== 'string' || !member.trim()) {
      throw new Error('Every member must have a valid name')
    }

    return member.trim()
  })

  const memberKeys = normalizedMembers.map(member => member.toLowerCase())

  if (new Set(memberKeys).size !== normalizedMembers.length) {
    throw new Error('Group members must have unique names')
  }

  const paidAmounts = new Map(
    normalizedMembers.map(member => [member.toLowerCase(), 0])
  )

  let totalCents = 0

  expenses.forEach(expense => {
    const amountCents = toCents(expense.amount)
    const payerKey = String(expense.paidBy || '').trim().toLowerCase()

    if (amountCents <= 0) {
      throw new Error('Expense amounts must be greater than zero')
    }

    if (!paidAmounts.has(payerKey)) {
      throw new Error('Every expense payer must belong to the group')
    }

    paidAmounts.set(
      payerKey,
      paidAmounts.get(payerKey) + amountCents
    )

    totalCents += amountCents
  })

  const baseShareCents = Math.floor(totalCents / normalizedMembers.length)
  const remainingCents = totalCents % normalizedMembers.length

  const balances = normalizedMembers.map((member, index) => {
    const shareCents = baseShareCents + (index < remainingCents ? 1 : 0)
    const balanceCents = paidAmounts.get(member.toLowerCase()) - shareCents

    return {
      member,
      balance: balanceCents / 100,
      balanceCents,
    }
  })

  return {
    total: totalCents / 100,
    sharePerPerson: Math.round(totalCents / normalizedMembers.length) / 100,
    balances: balances.map(({ member, balance }) => ({
      member,
      balance,
    })),
    internalBalances: balances,
  }
}

export const calculateSettlements = (members, expenses) => {
  const summary = calculateSettlementSummary(members, expenses)

  const debtors = summary.internalBalances
    .filter(person => person.balanceCents < 0)
    .map(person => ({ ...person }))
    .sort((a, b) => a.balanceCents - b.balanceCents)

  const creditors = summary.internalBalances
    .filter(person => person.balanceCents > 0)
    .map(person => ({ ...person }))
    .sort((a, b) => b.balanceCents - a.balanceCents)

  const payments = []

  let debtorIndex = 0
  let creditorIndex = 0

  while (
    debtorIndex < debtors.length &&
    creditorIndex < creditors.length
  ) {
    const debtor = debtors[debtorIndex]
    const creditor = creditors[creditorIndex]

    const paymentCents = Math.min(
      Math.abs(debtor.balanceCents),
      creditor.balanceCents
    )

    if (paymentCents >= 1) {
      payments.push({
        from: debtor.member,
        to: creditor.member,
        amount: paymentCents / 100,
      })
    }

    debtor.balanceCents += paymentCents
    creditor.balanceCents -= paymentCents

    if (debtor.balanceCents === 0) {
      debtorIndex++
    }

    if (creditor.balanceCents === 0) {
      creditorIndex++
    }
  }

  return payments
}
