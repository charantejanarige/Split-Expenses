// src/Pages/AddExpense.js
import React, { useState } from 'react';
import '../styles/add-expense.css';

const AddExpense = () => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [participants, setParticipants] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [balances, setBalances] = useState({});

  const allUsers = ['Ravi', 'Priya', 'Aman'];

  const handleParticipantChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setParticipants([...participants, value]);
    } else {
      setParticipants(participants.filter((p) => p !== value));
    }
  };

  const handleAddExpense = () => {
    const amt = parseFloat(amount);
    if (!title || !amt || !paidBy || participants.length === 0) return alert("Fill all fields");

    const share = parseFloat((amt / participants.length).toFixed(2));
    const newBalances = { ...balances };

    participants.forEach((person) => {
      if (person !== paidBy) {
        newBalances[person] = (newBalances[person] || 0) - share;
        newBalances[paidBy] = (newBalances[paidBy] || 0) + share;
      }
    });

    const newExpense = {
      title,
      amount: amt,
      paidBy,
      participants,
    };

    setExpenses([...expenses, newExpense]);
    setBalances(newBalances);

    // Clear form
    setTitle('');
    setAmount('');
    setPaidBy('');
    setParticipants([]);
  };

  // ✅ Convert balances into friendly text
  const getFriendlySummary = () => {
    const friendly = [];
    const users = Object.keys(balances);

    for (let i = 0; i < users.length; i++) {
      for (let j = 0; j < users.length; j++) {
        if (i === j) continue;
        const personA = users[i];
        const personB = users[j];
        const net = ((balances[personA] || 0) - (balances[personB] || 0)) / 2;

        if (net < 0) {
          friendly.push(`${personA} owes ${personB} ₹${Math.abs(net).toFixed(2)}`);
        }
      }
    }

    // Remove duplicates (same pairs repeated)
    return [...new Set(friendly)];
  };

  return (
    <div className="add-expense-container">
      <div className="left-form">
        <h2>Add Expense</h2>
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)}>
          <option value="">Who Paid?</option>
          {allUsers.map((user) => (
            <option key={user} value={user}>{user}</option>
          ))}
        </select>

        <div className="participants-checkbox">
          <label>Participants:</label>
          {allUsers.map((user) => (
            <div key={user}>
              <input
                type="checkbox"
                id={user}
                value={user}
                checked={participants.includes(user)}
                onChange={handleParticipantChange}
              />
              <label htmlFor={user}>{user}</label>
            </div>
          ))}
        </div>

        <button onClick={handleAddExpense}>Add Expense</button>
      </div>

      <div className="right-summary">
        <h2>Balance Summary</h2>
        {getFriendlySummary().length > 0 ? (
          <ul>
            {getFriendlySummary().map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ul>
        ) : (
          <p>No balances yet</p>
        )}
      </div>
    </div>
  );
};

export default AddExpense;
