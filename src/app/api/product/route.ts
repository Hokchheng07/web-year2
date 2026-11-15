import { NextResponse } from "next/server";



export async function GET(){

    const requestData = await fetch(`${process.env.DUMMY_API}/products`);

    const response = await requestData.json();

    return NextResponse.json(response)
}