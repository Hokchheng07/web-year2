"use client"
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from 'react'

export default function SearchPage() {

const pathname = usePathname();

const router = useRouter();

const searchParams = useSearchParams();
  return (
    <div>
        PathName = {`${pathname}`}
    <button
        className=" m-5 p-4 rounded border"
        onClick={() => router.push("/")}
    >
        Click And Go HomePage
    </button>

    <button
        className=" m-5 p-4 rounded border"
        onClick={() => router.forward()}
    >
        Click To Forward
    </button>

    <button 
        className=" m-5 p-4 rounded border"
        onClick={() => router.back()}
      >
        Click And Go BackWards
      </button>

    <h1>
        Search Params : {`${searchParams}`}
    </h1>


    </div>
  );
}
