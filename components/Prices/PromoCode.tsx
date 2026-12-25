"use client"

import { useState } from "react"

type Promo = {
  promoname: string
  procent: number
}

interface PromoCodeProps {
  promos: Promo[]
  price: number
  time: number
  onApply: (promo: Promo | null, finalPrice: number) => void
}

export default function PromoCode({ promos, price, time, onApply }: PromoCodeProps) {
  const [promoCode, setPromoCode] = useState("")
  const [message, setMessage] = useState("")

  function applyPromo(e: React.FormEvent) {
    e.preventDefault()

    const promo = promos.find(
      p => p.promoname.toLowerCase() === promoCode.trim().toLowerCase()
    )

    if (!promo) {
      onApply(null, price)
      setMessage("Промокод не найден или сейчас недоступен")
      return
    }

    if (time > 256) {
      onApply(null, price)
      setMessage("Промокод не предназначен для этой программы")
      return
    }

    const finalPrice = Math.round(price * (1 - promo.procent / 100))

    onApply(promo, finalPrice)
    setMessage(`Скидка ${promo.procent}% применена`)
  }

  return (
    <form onSubmit={applyPromo} className="mt-1">
     
  <input
    value={promoCode}
    onChange={e => setPromoCode(e.target.value)}
    className="w-full flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm !text-white outline-none transition placeholder:text-white/35 focus:border-white/30 focus:bg-white/[0.08]"
    placeholder="Введите промокод"
    maxLength={26}
  />

  <button
    type="submit"
    className="mt-2 w-full shrink-0 rounded-xl border border-white/15 bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/[0.15] active:scale-[0.98] cursor-pointer"
  >
    Применить
  </button>


      {message && <p className="!text-md mt-2 text-red-400">{message}</p>}
    </form>
  )
}