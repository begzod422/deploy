'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import "./globals.css"

function Home() {

  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleLogin(e) {
    e.preventDefault()

    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    })

    const data = await res.json()

    if (res.ok) {
      alert(`Xush kelibsiz ${data.user.name}`)
      router.push("/profil")
    } else {
      alert(data.message)
    }
  }

  return (
    <div className='wrapper'>

      <form className='card' onSubmit={handleLogin}>

        <h1 className='title'>Tizimga Kirish</h1>

        <input
          type="email"
          placeholder='Emailingizni kiriting'
          className='input'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder='Parolingizni kiriting'
          className='input'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type='submit' className='btn'>
          Kirish
        </button>

        <p className='text'>
          Akkauntingiz yoqmi?
          <a href="/register"> Royxatdan oting</a>
        </p>

      </form>

    </div>
  )
}

export default Home