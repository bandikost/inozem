
import { cache } from "react"
import { UserRow } from "@/app/interface/user"

export const getProfile = cache(async (token: string): Promise<UserRow> => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_BASE_URL не задан")
  }

  const res = await fetch(`${baseUrl}/api/profile`, {
    headers: {
      Cookie: `token=${token}`,
    },
    cache: "no-store",
  })

  if (!res.ok) {
    const body = await res.text()

    console.error("[GET PROFILE FAILED]", {
      status: res.status,
      body,
    })

    throw new Error(`Ошибка получения профиля: HTTP ${res.status}`)
  }

  return res.json()
})
