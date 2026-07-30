import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  let url = searchParams.get("url") ?? "";

  if (!url) {
    return new NextResponse("Missing PDF URL", {
      status: 400,
    });
  }

  try {
    const match = url.match(
      /\/file\/d\/([^/]+)/
    );

    if (match) {
      const fileId = match[1];

      url = `https://drive.google.com/uc?export=download&id=${fileId}`;
    }

    console.log("Final PDF URL:", url);

    const response = await fetch(url);

    if (!response.ok) {
      return new NextResponse(
        "Failed to fetch PDF",
        {
          status: 500,
        }
      );
    }

    const pdfBuffer =
      await response.arrayBuffer();

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline",
      },
    });

  } catch (error) {

    console.error(error);

    return new NextResponse(
      "Server error",
      {
        status: 500,
      }
    );
  }
}