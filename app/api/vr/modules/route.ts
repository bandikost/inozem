
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { RowDataPacket } from "mysql2/promise";

export const dynamic = "force-dynamic";

interface VRModule extends RowDataPacket {
  id: number;
  title: string;
  content: string;
  game_config: string;
}

export async function GET() {
  try {
    const [rows] = await db.query<VRModule[]>(`
      SELECT
        id,
        title,
        content,
        game_config
      FROM vr_modules
      ORDER BY id ASC
    `);

    const modules = rows.map((module) => {
      let gameConfig = {};

      try {
        gameConfig =
          typeof module.game_config === "string"
            ? JSON.parse(module.game_config)
            : module.game_config;
      } catch {
        gameConfig = {};
      }

      return {
        id: module.id,
        title: module.title,
        content: module.content,
        gameConfig,
      };
    });

    return NextResponse.json(modules);
  } catch (error) {
    console.error("VR modules GET error:", error);

    return NextResponse.json(
      { error: "Не удалось загрузить учебные модули" },
      { status: 500 }
    );
  }
}
