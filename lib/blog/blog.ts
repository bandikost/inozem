import { db } from "../db"

export async function getBlogBySlug(slug: string) { 
  const [rows] = await db.execute(`SELECT * FROM news WHERE slug = ? LIMIT 1 `, [slug] 

  ) 
  return (rows as any[])[0] ?? null
}