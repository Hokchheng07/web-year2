import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {

  const requestData = await request.json();

  const response = await fetch(`${process.env.ISHOP_API}/auth/login`, {

    method : 'POST',
    headers : {'Content-type' : 'application/json'},
    body : JSON.stringify(requestData)

  });

  const data = await response.json();
  // add refreshToken into cookie

  const cookieStore = await cookies();
  const cookieName = 'refresh_ishop_token';
  const cookieValue = data?.refreshToken;

  if (cookieValue) {
    cookieStore.set(cookieName, cookieValue);
  }


  return NextResponse.json({ message: data }, { status: response.status });
}
