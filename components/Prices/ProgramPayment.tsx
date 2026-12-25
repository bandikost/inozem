
"use client"

import { useState } from "react"
import { CheckCircle2, CreditCard, Tag } from "lucide-react"
import PayButton from "@/components/ui/Buttons/PayButton"
import PromoCode from "./PromoCode"

type Promo = {
  promoname: string
  procent: number
}

interface Props {
  programId: number
  price: number
  time: number
  promos: Promo[]
}

export default function ProgramPayment({
  programId,
  price,
  time,
  promos
}: Props) {
  const [finalPrice, setFinalPrice] = useState(price)
  const [promoCode, setPromoCode] = useState<string | null>(null)

  const discount = price - finalPrice

  return (
    <div className="mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
      <div className="flex flex-col gap-6">
        <div>
          <span className="text-sm text-white/50">
            Стоимость программы
          </span>

          <div className="mt-2 flex flex-wrap items-baseline gap-3">
            <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
              {finalPrice.toLocaleString("ru-RU")} ₽
            </span>

            {discount > 0 && (
              <span className="text-lg text-white/35 line-through">
                {price.toLocaleString("ru-RU")} ₽
              </span>
            )}
          </div>

          {discount > 0 && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-1.5 text-sm text-green-400">
              <CheckCircle2 size={16} />
              Скидка {discount.toLocaleString("ru-RU")} ₽
            </div>
          )}
        </div>

        <div className="h-px bg-white/10" />

        <div>
          <div className="mb-3 flex items-center gap-2">
            <Tag size={17} className="text-white/60" />
            <span className="text-sm font-medium text-white">
              Промокод
            </span>
          </div>

          <PromoCode
            promos={promos}
            price={price}
            time={time}
            onApply={(promo, newPrice) => {
              setPromoCode(promo?.promoname ?? null)
              setFinalPrice(newPrice)
            }}
          />
        </div>

        <div className="pt-1">
          <PayButton
            programId={programId}
            promoCode={promoCode}
          />

          <p className="mt-3 flex items-center justify-center gap-2 text-xs text-white/40">
            <CreditCard size={14} />
            Безопасная онлайн-оплата
          </p>
        </div>
      </div>
    </div>
  )
}
