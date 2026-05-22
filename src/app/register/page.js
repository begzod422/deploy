'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

function Register() {

  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleRegister(e) {

    e.preventDefault()

    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        email,
        password,
      }),
    })

    const data = await res.json()

    if (res.ok) {
      alert("Account yaratildi")
      router.push("/")
    } else {
      alert(data.message)
    }
  }

  return (
    <form onSubmit={handleRegister}>

      <input
        type="text"
        placeholder='name'
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder='email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder='password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type='submit'>
        Register
      </button>

    </form>
  )
}

export default Register