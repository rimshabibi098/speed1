'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Car } from '@/types'; // Humne pehle types file banayi thi
import { formatPrice } from '@/lib/utils'; // Utility function for currency

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <div className="group relative bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200">
      
      {/* 1. Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        {/* Badge: Status */}
        <div className="absolute top-6 left-6 z-10">
          <span className="bg-black/90 backdrop-blur-md text-white text-[8px] font-black uppercase tracking-[0.3em] px-4 py-2 rounded-full">
            {car.status || 'AVAILABLE'}
          </span>
        </div>

        {/* The Car Image */}
        <Image
          src={car.mainImage || '/placeholder-car.jpg'}
          alt={`${car.brand} ${car.model}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors duration-500" />
      </div>

      {/* 2. Content Section */}
      <div className="p-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mb-2">
              {car.brand}
            </p>
            <h3 className="text-2xl font-black italic uppercase tracking-tighter text-black leading-none">
              {car.model}
            </h3>
          </div>
          <p className="text-xs font-bold text-gray-400 tabular-nums">
            {car.year}
          </p>
        </div>

        {/* Technical Mini-Specs */}
        <div className="flex gap-6 mb-8 border-y border-gray-50 py-4">
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Mileage</span>
            <span className="text-[10px] font-bold text-black uppercase">{car.mileage?.toLocaleString()} KM</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Engine</span>
            <span className="text-[10px] font-bold text-black uppercase">{car.horsepower || '---'} HP</span>
          </div>
        </div>

        {/* Pricing & Action */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Acquisition</span>
            <span className="text-xl font-black italic text-black">
              ${car.price?.toLocaleString()}
            </span>
          </div>

          <Link 
            href={`/inventory/${car.slug}`}
            className="bg-black text-white p-4 rounded-2xl group-hover:bg-blue-600 transition-all active:scale-95"
          >
            <svg 
              width="20" height="20" viewBox="0 0 24 24" fill="none" 
              stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter"
            >
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}