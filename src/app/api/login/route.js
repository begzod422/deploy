let users = [
  {
    id: 1,
    email: "email@gmail.com",
    password: "password1",
    name: "User One",
  },
]

// GET
export async function GET() {
  return Response.json(users)
}

// REGISTER
export async function POST(req) {

  const { email, password, name } = await req.json()

  // email borligini tekshiradi
  const existingUser = users.find(
    (u) => u.email === email
  )

  // agar bor bolsa
  if (existingUser) {
    return Response.json(
      {
        message: "Bu email oldin ishlatilgan",
      },
      {
        status: 400,
      }
    )
  }

  // yangi user
  const newUser = {
    id: Date.now(),
    email,
    password,
    name,
  }

  users.push(newUser)

  return Response.json(
    {
      message: "Royxatdan otildi",
      user: newUser,
    },
    {
      status: 201,
    }
  )
}

// DELETE
export async function DELETE(req) {

  const { id } = await req.json()

  users = users.filter(
    (u) => u.id !== id
  )

  return Response.json(
    {
      message: "User deleted",
    },
    {
      status: 200,
    }
  )
}