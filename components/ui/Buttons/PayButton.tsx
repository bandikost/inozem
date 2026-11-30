
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, LoaderCircle } from "lucide-react"

type Props = {
  programId: number
  promoCode: string | null
}

export default function PayButton({ programId, promoCode }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const pay = async () => {
    if (loading) return

    setLoading(true)
    setError("")

    try {
      const userRes = await fetch("/api/profile")

      if (!userRes.ok) {
        router.push("/login")
        return
      }

      const user = await userRes.json()

      const res = await fetch("/api/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          programId,
          userId: user.id,
          promoCode,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.Success || !data.PaymentURL) {
        throw new Error(data.details || data.error || data.Message || "Не удалось создать платёж")
      }

      window.location.href = data.PaymentURL
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Произошла ошибка при оплате"
      )
      setLoading(false)
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={pay}
        disabled={loading}
        className="flex w-full items-center justify-center cursor-pointer hover:opacity-50 gap-2 rounded-xl bg-white px-6 py-4 font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <LoaderCircle size={19} className="animate-spin" />
            Подготовка платежа...
          </>
        ) : (
          <>
            Оплатить онлайн
            <ArrowRight size={18} />
          </>
        )}
      </button>

      {error && (
        <p className="mt-3 text-center text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
