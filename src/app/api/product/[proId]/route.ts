import { NextResponse, NextRequest } from "next/server";



export async function GET(
    _req: NextRequest,
    {params} : {params : Promise<{proId:string}>}
) {
    const {proId} = await params;
    
    const response = await fetch(`${process.env.DUMMY_API}/products/${proId}`);

    const data = await response.json();

    
    return NextResponse.json(data);

}