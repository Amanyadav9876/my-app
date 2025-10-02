import React, { useState } from 'react';

const KittyParty = () => {
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({ type: '', name: '', number: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (form.name && form.number && form.type) {
      setMembers([...members, { ...form }]);
      setForm({ type: '', name: '', number: '' });
    }
  };

  const handleFinalise = e => {
    e.preventDefault();

    if (members.length === 0) {
      alert("Please add the members to the party");
      return;
    }

    const party = {
      name: form.type || (members[0]?.type ?? 'unnamed party'),
      members,
      Date: new Date().toLocaleDateString(),
      createdBy: localStorage.getItem('user')
        ? JSON.parse(localStorage.getItem('user')).name
        : "guest",
    };

    localStorage.setItem('party', JSON.stringify(party));
    window.location.hash = '#/party';
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#f8fafc]">
      <div className="w-full max-w-md p-8 rounded-lg shadow-xl bg-white">
        <h2 className="text-center text-xl font-semibold mb-4">Kitty Party Members</h2>
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="mb-4">
            <label htmlFor="type" className="block text-sm mb-1">Party Name</label>
            <input
              id="type"
              name="type"
              value={form.type}
              onChange={handleChange}
              required
              className="w-full p-2.5 rounded-md border border-gray-200"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm mb-1">Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-2.5 rounded-md border border-gray-200"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="number" className="block text-sm mb-1">Number</label>
            <input
              id="number"
              name="number"
              value={form.number}
              onChange={handleChange}
              required
              className="w-full p-2.5 rounded-md border border-gray-200"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-pink-500 hover:bg-pink-600 text-white rounded-md font-semibold"
          >
            Add Member
          </button>
        </form>

        <ul className="divide-y divide-gray-200 mb-4">
          {members.map((m, i) => (
            <li key={i} className="py-2 flex justify-between">
              <span>{m.name}</span>
              <span>{m.number}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleFinalise}
          className="w-full py-2.5 bg-pink-500 hover:bg-pink-700 text-white rounded-md font-semibold"
        >
          Finalise
        </button>
      </div>
    </div>
  );
};

export default KittyParty;
