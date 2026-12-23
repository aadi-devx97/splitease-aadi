import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateSettlements,
  calculateSettlementSummary,
} from '../utils/settlementCalculator.js'

const caseOneMembers = ['Aman', 'Riya', 'Karan']
const caseOneExpenses = [
  { amount: 900, paidBy: 'Aman' },
  { amount: 300, paidBy: 'Riya' },
]

test('three people: generates the expected two settlements', () => {
  const payments = calculateSettlements(caseOneMembers, caseOneExpenses)

  assert.deepEqual(payments, [
    { from: 'Karan', to: 'Aman', amount: 400 },
    { from: 'Riya', to: 'Aman', amount: 100 },
  ])
})

test('four people: generates three payments that settle everyone', () => {
  const members = ['A', 'B', 'C', 'D']
  const expenses = [
    { amount: 1000, paidBy: 'A' },
    { amount: 600, paidBy: 'B' },
  ]

  const payments = calculateSettlements(members, expenses)

  assert.equal(payments.length, 3)

  const balances = new Map(
    calculateSettlementSummary(members, expenses).balances.map(
      person => [person.member, Math.round(person.balance * 100)]
    )
  )

  payments.forEach(payment => {
    const amount = Math.round(payment.amount * 100)

    balances.set(payment.from, balances.get(payment.from) + amount)
    balances.set(payment.to, balances.get(payment.to) - amount)
  })

  for (const balance of balances.values()) {
    assert.equal(balance, 0)
  }
})

test('everyone paid equally: returns no settlements', () => {
  const members = ['Aman', 'Riya', 'Karan']
  const expenses = [
    { amount: 300, paidBy: 'Aman' },
    { amount: 300, paidBy: 'Riya' },
    { amount: 300, paidBy: 'Karan' },
  ]

  assert.deepEqual(calculateSettlements(members, expenses), [])
})

test('no expenses: returns an empty settlement list without crashing', () => {
  const payments = calculateSettlements(
    ['Aman', 'Riya', 'Karan'],
    []
  )

  assert.deepEqual(payments, [])
})

test('settlements never contain more than members minus one payments', () => {
  const members = ['A', 'B', 'C', 'D']
  const expenses = [
    { amount: 1000, paidBy: 'A' },
    { amount: 600, paidBy: 'B' },
  ]

  const payments = calculateSettlements(members, expenses)

  assert.ok(payments.length <= members.length - 1)
})

test('splits amounts with remainder cents without losing money', () => {
  const members = ['A', 'B', 'C']
  const expenses = [
    { amount: 100, paidBy: 'A' },
  ]

  const summary = calculateSettlementSummary(members, expenses)
  const payments = calculateSettlements(members, expenses)

  const totalBalanceCents = summary.balances.reduce(
    (total, person) => total + Math.round(person.balance * 100),
    0
  )

  const totalSettlementCents = payments.reduce(
    (total, payment) => total + Math.round(payment.amount * 100),
    0
  )

  assert.equal(totalBalanceCents, 0)
  assert.equal(totalSettlementCents, 6666)

  assert.deepEqual(
    summary.balances.map(person => Math.round(person.balance * 100)),
    [6666, -3333, -3333]
  )
})
