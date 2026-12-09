
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { RowDataPacket } from "mysql2/promise";

export const dynamic = "force-dynamic";

interface VRModule extends RowDataPacket {
  id: number;
  title: string;
  content: string;
  game_config: string;
  item_names: string | null;
}

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

const DEFAULT_ITEM_NAMES = [
  "Ответственные",
  "Рабочие группы",
  "Ассортимент",
  "Бюджет",
  "Закупка",
];

export async function GET(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const moduleId = Number(id);

    if (!Number.isInteger(moduleId) || moduleId < 1 || moduleId > 8) {
      return NextResponse.json(
        { error: "Некорректный номер модуля" },
        { status: 400 }
      );
    }

    const [rows] = await db.query<VRModule[]>(
      `
        SELECT id, title, content, game_config, item_names
        FROM vr_modules
        WHERE id = ?
        LIMIT 1
      `,
      [moduleId]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Модуль не найден" },
        { status: 404 }
      );
    }

    const module = rows[0];

    let gameConfig: Record<string, unknown> = {};

    try {
      gameConfig =
        typeof module.game_config === "string"
          ? JSON.parse(module.game_config)
          : module.game_config || {};
    } catch {
      gameConfig = {};
    }

    const itemNames = module.item_names
      ? module.item_names
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : DEFAULT_ITEM_NAMES;

    return NextResponse.json({
      id: module.id,
      title: module.title,
      content: module.content,
      gameConfig: {
        ...gameConfig,
        items: itemNames,
      },
    });
  } catch (error) {
    console.error("VR module GET error:", error);

    return NextResponse.json(
      { error: "Не удалось загрузить модуль" },
      { status: 500 }
    );
  }
}
