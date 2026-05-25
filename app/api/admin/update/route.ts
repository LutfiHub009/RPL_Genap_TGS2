import { NextResponse } from "next/server";
import { getCookie } from "@/lib/helper";

export async function POST(req: Request) {
  try {
    const token = await getCookie("token");
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/updatebarang`;

    // Forward the incoming FormData directly to the external API
    const formData = await req.formData();

    const res = await fetch(url, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: formData as unknown as BodyInit,
    });

    const text = await res.text();

    // Try to parse JSON, otherwise return raw text
    try {
      const json = JSON.parse(text);
      return NextResponse.json(json, { status: res.status });
    } catch (_) {
      return new NextResponse(text, { status: res.status });
    }
  } catch (err) {
    return NextResponse.json({ status: false, message: String(err) }, { status: 500 });
  }
}
