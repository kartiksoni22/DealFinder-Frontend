'use client';
import { useSearchParams } from 'next/navigation';

export default function ProductContent() {
  const searchParams = useSearchParams();
  // Yahan woh logic hai jo tumhara product fetch karta hai
  const productId = searchParams.get('id'); 

  return (
    <div>
      <h1>Product Page</h1>
      <p>Fetching details for ID: {productId}</p>
      {/* Yahan apna purana main logic paste kar dena */}
    </div>
  );
}