import React, { useState } from 'react'

const Login = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !email || !password) return

    const user = { name, email }
    try {
      localStorage.setItem('user', JSON.stringify(user))
    } catch (err) {
      console.warn('localStorage error', err)
    }
    // navigate to profile
    window.location.hash = '#/profile'
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8fafc]">
      <div className="w-full max-w-[420px] p-8 rounded-lg shadow-xl bg-white">
        <h2 className="text-center text-xl font-semibold mb-4">Sign in to your account</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name" className="block text-sm mb-1">Full name</label>
          <input id="name" name="name" value={name} onChange={e => setName(e.target.value)} required className="w-full p-2.5 mb-4 rounded-md border border-gray-200" />

          <label htmlFor="email" className="block text-sm mb-1">Email</label>
          <input id="email" name="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-2.5 mb-4 rounded-md border border-gray-200" />

          <label htmlFor="password" className="block text-sm mb-1">Password</label>
          <input id="password" name="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-2.5 mb-4 rounded-md border border-gray-200" />

          <button type="submit" className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-md font-semibold">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
