import { NextResponse, NextRequest } from "next/server";



export async function GET(
  _req: NextRequest,
  {
    params,
    searchParams,
  }: {
    params: Promise<{ proId: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  },
) {
  const { proId } = await params;
  const {category=''} = await searchParams;
  const response = await fetch(`${process.env.DUMMY_API}/products/${proId}`);

  const data = await response.json();

  return NextResponse.json(data);
}