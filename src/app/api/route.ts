


import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
    const cookie = req.cookies.get("hokchheng_cookies");
    const person = {
        "name" : 'yaya', "age" : 18, "DOB":"11-08-2024"
    }
    return NextResponse.json(person);
}