import React from 'react'

const Profile = () => {
  let user = null
  try {
    const raw = localStorage.getItem('user')
    if (raw) user = JSON.parse(raw)
  } catch (err) {
    console.warn('failed to parse user', err)
  }

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 bg-white rounded shadow">No user found. Please login.</div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-6">
          <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold">{user.name?.charAt(0).toUpperCase()}</div>
          <div>
            <h2 className="text-2xl font-semibold">{user.name}</h2>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </div>

        <section className="mt-6">
          <h3 className="font-semibold mb-2">Profile details</h3>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-gray-500">Name</dt>
              <dd className="font-medium">{user.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="font-medium">{user.email}</dd>
            </div>
          </dl>
        </section>

        <div className="mt-6 flex gap-3">
          <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={() => alert('Edit profile - not implemented')}>Edit Profile</button>
          <button className="px-4 py-2 bg-red-500 text-white rounded" onClick={() => { localStorage.removeItem('user'); window.location.hash = '#/' }}>Logout</button>
        </div>
      </div>
    </div>
  )
}

export default Profile
