
import { NextResponse } from "next/server";
import crypto from "crypto";
import { getProgramById } from "@/lib/programm";
import { db } from "@/lib/db";

function makeToken(
  data: Record<string, any>,
  password: string
) {
  const tokenData: Record<string, any> = {
    ...data,
    Password: password,
  };

  const token = Object.keys(tokenData)
    .filter((key) => {
      const value = tokenData[key];

      return (
        value !== undefined &&
        value !== null &&
        typeof value !== "object"
      );
    })
    .sort()
    .map((key) => String(tokenData[key]))
    .join("");

  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

export async function POST(request: Request) {
  try {

    const { programId, userId, promoCode } = await request.json();

    if (!programId || !userId) {
      return NextResponse.json(
        {
          error: "Не переданы programId или userId",
        },
        {
          status: 400,
        }
      );
    }



    const program = await getProgramById(programId);

    if (!program) {
      return NextResponse.json(
        {
          error: "Программа не найдена",
        },
        {
          status: 404,
        }
      );
    }


let discount = 0

if (promoCode) {
  const [promos] = await db.query(
  `
  SELECT promoname, procent
  FROM promo
  WHERE promoname = ?
    AND (start_date IS NULL OR start_date <= CURDATE())
    AND (end_date IS NULL OR end_date >= CURDATE())
  LIMIT 1
  `,
  [promoCode.trim()]
)

  const promo = (promos as {
    promoname: string
    procent: number
  }[])[0]

  if (!promo) {
    return NextResponse.json(
      {
        error: "Промокод недействителен или срок его действия истёк"
      },
      { status: 400 }
    )
  }

  discount = Number(promo.procent)

  if (discount <= 0 || discount > 100) {
    return NextResponse.json(
      { error: "Некорректная скидка промокода" },
      { status: 400 }
    )
  }
}

const finalPrice = Math.round(
  Number(program.price) * (1 - discount / 100)
)
    const [users] = await db.query(
      `
      SELECT email
      FROM users
      WHERE id = ?
      LIMIT 1
      `,
      [userId]
    );

    const user = (users as { email: string | null }[])[0];

    if (!user) {
      return NextResponse.json(
        {
          error: "Пользователь не найден",
        },
        {
          status: 404,
        }
      );
    }

    if (!user.email) {
      return NextResponse.json(
        {
          error: "У пользователя отсутствует email",
        },
        {
          status: 400,
        }
      );
    }


    const orderId = crypto.randomUUID();


    await db.query(
      `
      INSERT INTO payments (
        user_id,
        program_id,
        order_id,
        amount,
        status
      )
      VALUES (?, ?, ?, ?, 'NEW')
      `,
      [
        userId,
        programId,
        orderId,
        finalPrice,
      ]
    );

 
    const amount = finalPrice * 100

    const body = {
      TerminalKey: process.env.TINKOFF_TERMINAL_KEY!,
      Amount: amount,
      OrderId: orderId,
      Description: program.name,

      SuccessURL:
        `https://xn--e1adcscg.xn--p1ai/payment/success?order=${orderId}`,

      NotificationURL:
        "https://xn--e1adcscg.xn--p1ai/api/payment/notify",

      Receipt: {
        Email: user.email,

        Taxation: "usn_income",

        Items: [
          {
            Name: program.name,
            Price: amount,
            Quantity: 1,
            Amount: amount,
            Tax: "none",
          },
        ],
      },
    };


    const token = makeToken(
      body,
      process.env.TINKOFF_SECRET_KEY!
      
    )

    

    console.log("PAYMENT INIT:", {
      orderId,
      userId,
      email: user.email,
      programId,
      programName: program.name,
      amount,
    });


    const res = await fetch(
      "https://securepay.tinkoff.ru/v2/Init",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...body,
          Token: token,
        }),
      }
    );


    const tinkoffResponse = await res.json();

    console.log(
      "TINKOFF RESPONSE:",
      tinkoffResponse
    );

  
    if (
      tinkoffResponse.Success &&
      tinkoffResponse.PaymentId
    ) {
      await db.query(
        `
        UPDATE payments
        SET payment_id = ?
        WHERE order_id = ?
        `,
        [
          tinkoffResponse.PaymentId,
          orderId,
        ]
      );
    }

    return NextResponse.json(
      tinkoffResponse
    );

  } catch (error) {
    console.error(
      "PAYMENT ERROR:",
      error
    );

    if (error instanceof Error) {
      console.error(
        "MESSAGE:",
        error.message
      );

      console.error(
        "CAUSE:",
        error.cause
      );

      console.error(
        "STACK:",
        error.stack
      );
    }

    return NextResponse.json(
      {
        error: "Payment init failed",

        details:
          error instanceof Error
            ? error.message
            : String(error),

        cause:
          error instanceof Error
            ? String(error.cause)
            : null,
      },
      {
        status: 500,
      }
    );
  }
}
