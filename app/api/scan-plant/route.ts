import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No image uploaded" },
        { status: 400 }
      );
    }

    const buffer = await file.arrayBuffer();

    const HF_URL =
      "https://router.huggingface.co/models/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification";

    const response = await fetch(HF_URL, {
      method: "POST",
      headers: {
        "Content-Type": file.type, // important (image/jpeg, image/png)
        Accept: "application/json",
      },
      body: buffer,
    });

    const text = await response.text();
    console.log("HF RAW:", text);

    let json;
    try {
      json = JSON.parse(text);
    } catch (err) {
      return NextResponse.json(
        { error: "Invalid HF JSON", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json(json);
  } catch (err: any) {
    return NextResponse.json(
      { error: "Scan failed", details: err.message },
      { status: 500 }
    );
  }
}
