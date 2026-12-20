
import { NextRequest, NextResponse } from "next/server"
import { createHash } from "crypto"
import { verifyToken } from "@/lib/tokens/jwt"
import { db } from "@/lib/db"

type JwtPayload = {
  id: number
}

function getLinkHash(href: string) {
  return createHash("sha256").update(href).digest("hex")
}

async function getUserId(req: NextRequest): Promise<number | null> {
  const token = req.cookies.get("token")?.value

  if (!token) return null

  try {
    const decoded = verifyToken(token) as JwtPayload

    if (!decoded?.id) return null

    return decoded.id
  } catch {
    return null
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = await getUserId(req)

    if (!userId) {
      return NextResponse.json(
        { error: "Не авторизован" },
        { status: 401 }
      )
    }

    const programmId = Number(
      req.nextUrl.searchParams.get("programmId")
    )

    if (!Number.isInteger(programmId) || programmId <= 0) {
      return NextResponse.json(
        { error: "Некорректный programmId" },
        { status: 400 }
      )
    }

    const [rows] = await db.query(
      `SELECT link_href
       FROM viewed_program_links
       WHERE user_id = ? AND programm_id = ?`,
      [userId, programmId]
    )

    return NextResponse.json({
      viewedLinks: (rows as { link_href: string }[]).map(
        (row) => row.link_href
      ),
    })
  } catch (error) {
    console.error("GET viewed-links error:", error)

    return NextResponse.json(
      { error: "Ошибка получения просмотренных ссылок" },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getUserId(req)

    if (!userId) {
      return NextResponse.json(
        { error: "Не авторизован" },
        { status: 401 }
      )
    }

    const body = await req.json()

    const programmId = Number(body.programmId)
    const href = body.href

    if (
      !Number.isInteger(programmId) ||
      programmId <= 0 ||
      typeof href !== "string" ||
      !href.trim() ||
      href.length > 2048
    ) {
      return NextResponse.json(
        { error: "Некорректные данные" },
        { status: 400 }
      )
    }

    const linkHash = getLinkHash(href)

    await db.query(
      `INSERT INTO viewed_program_links
        (user_id, programm_id, link_href, link_hash)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         viewed_at = CURRENT_TIMESTAMP`,
      [userId, programmId, href, linkHash]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("POST viewed-links error:", error)

    return NextResponse.json(
      { error: "Ошибка сохранения просмотра" },
      { status: 500 }
    )
  }
}
