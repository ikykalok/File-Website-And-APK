import { NextResponse } from "next/server";
import { getLatestApkRelease } from "@/lib/github-release";

export const revalidate = 300;

export async function GET() {
  const release = await getLatestApkRelease();
  return NextResponse.json(release, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
