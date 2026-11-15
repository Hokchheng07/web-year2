


import { useParams } from 'next/navigation';
import React from 'react'

export default async function ModalProduct({ params }: { params: Promise<{ id: number }> }) {

    const {id} = await params;


  return <div></div>;
}
