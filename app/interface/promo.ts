import { RowDataPacket } from "mysql2"

export interface Promo extends RowDataPacket {
  id: number
  name: string | null
  promoname: string | null
  procent: number | null
  title: string | null
  suptitle: string | null
  text: string | null
  clarification: string | null
  created_at: Date
  start_date: Date | null
  end_date: Date | null
}

