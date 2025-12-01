import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const BACKEND_BASE_URL = "https://tam-tac.com";

export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const promotionCode = searchParams.get("promotionCode");
    const status = searchParams.get("status");

    if (!promotionCode || status === null) {
      return NextResponse.json(
        { message: "promotionCode và status là bắt buộc" },
        { status: 400 }
      );
    }

    const backendUrl = `${BACKEND_BASE_URL}/api/promotions/${promotionCode}/status?status=${status}`;

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized - No token found" },
        { status: 401 }
      );
    }

    const res = await fetch(backendUrl, {
      method: "PUT",
      headers: {
        accept: "*/*",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error changing promotion status:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
