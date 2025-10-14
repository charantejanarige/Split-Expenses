// src/Pages/add-expense.js
import React, { useState } from 'react';
import '../styles/add-expense.css';

const AddExpense = () => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [participants, setParticipants] = useState([]);
  const [selectedParticipants, setSelectedParticipants] = useState([]);
  const [newParticipant, setNewParticipant] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [balances, setBalances] = useState({});

  const handleAddParticipant = () => {
    if (
      newParticipant &&
      !participants.includes(newParticipant.trim())
    ) {
      const trimmed = newParticipant.trim();
      setParticipants([...participants, trimmed]);
      setSelectedParticipants([...selectedParticipants, trimmed]);
      setNewParticipant('');
    }
  };

  const handleCheckboxChange = (name) => {
    if (selectedParticipants.includes(name)) {
      setSelectedParticipants(
        selectedParticipants.filter((p) => p !== name)
      );
    } else {
      setSelectedParticipants([...selectedParticipants, name]);
    }
  };

  const handleAddExpense = () => {
    const amt = parseFloat(amount);
    if (!title || !amt || !paidBy || selectedParticipants.length === 0) {
      alert('Please fill all fields and add/select participants.');
      return;
    }

    const share = parseFloat((amt / selectedParticipants.length).toFixed(2));
    const updatedBalances = { ...balances };

    selectedParticipants.forEach((person) => {
      if (person !== paidBy) {
        updatedBalances[person] = (updatedBalances[person] || 0) - share;
        updatedBalances[paidBy] = (updatedBalances[paidBy] || 0) + share;
      }
    });

    const newExpense = {
      title,
      amount: amt,
      paidBy,
      participants: selectedParticipants,
    };

    setExpenses([...expenses, newExpense]);
    setBalances(updatedBalances);

    // Clear form
    setTitle('');
    setAmount('');
    setPaidBy('');
    setSelectedParticipants([]);
  };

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
          friendly.push(
            `${personA} owes ${personB} ₹${Math.abs(net).toFixed(2)}`
          );
        }
      }
    }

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
          {participants.map((person, idx) => (
            <option key={idx} value={person}>
              {person}
            </option>
          ))}
        </select>

        <div className="participant-entry">
          <input
            type="text"
            placeholder="Add participant name"
            value={newParticipant}
            onChange={(e) => setNewParticipant(e.target.value)}
          />
          <button className="add-btn" onClick={handleAddParticipant}>
            Add
          </button>
        </div>

        <div className="participants-checkbox">
          <label>Select Participants:</label>
          {participants.map((person, idx) => (
            <div key={idx} className="checkbox-row">
              <input
                type="checkbox"
                id={`check-${person}`}
                checked={selectedParticipants.includes(person)}
                onChange={() => handleCheckboxChange(person)}
              />
              <label htmlFor={`check-${person}`}>{person}</label>
            </div>
          ))}
        </div>

        <button className="submit-btn" onClick={handleAddExpense}>
          Add Expense
        </button>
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
