import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {

const requestData = await request.json()

const response = await fetch(
  `${process.env.ISHOP_API}/users/user-signup?emailVerified=true`,
  {method : 'POST',
  headers : {
      'Content-type' : "application/json"
    },
  body : JSON.stringify(requestData) 
  }
);
  const data = await response.json()
  return NextResponse.json({ message: data });
}
