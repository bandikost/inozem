import { Promo } from "@/app/interface/promo"
import { db } from "@/lib/db"

export async function getPromo(): Promise<Promo[]> {
  const [rows] = await db.query<Promo[]>(`
    SELECT
      id, name, promoname, procent, title, suptitle,
      text, clarification, created_at, start_date, end_date
    FROM promo
    WHERE (start_date IS NULL OR start_date <= CURDATE())
      AND (end_date IS NULL OR end_date >= CURDATE())
  `)

  return rows
}

export async function getPromoPage(): Promise<Promo[]> {
  const [rows] = await db.query<Promo[]>(`
    SELECT
      id, name, promoname, procent, title, suptitle,
      text, clarification, created_at, start_date, end_date
    FROM promo
   
  `)

  return rows
}