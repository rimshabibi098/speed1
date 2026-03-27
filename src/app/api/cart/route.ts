import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
// Import 'Car' directly from Prisma instead of custom types
import { Car } from '@prisma/client';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { carIds } = body; 

    if (!carIds || !Array.isArray(carIds)) {
      return NextResponse.json(
        { error: 'Invalid selection format. carIds must be an array.' },
        { status: 400 }
      );
    }

    // 1. Fetch only the selected cars from Neon DB
    const validatedCars = await prisma.car.findMany({
      where: {
        id: {
          in: carIds,
        },
      },
    });

    // 2. Calculate Total (Safe typing with Prisma's Car model)
    // Humne 'sum' ko number rakha aur 'car' ko Prisma ki Car type di hai
    const totalAmount = validatedCars.reduce((sum: number, car: Car) => {
      return sum + (car.price || 0);
    }, 0); // Yeh '0' initial value hai, iske baghair error aata hai

    // 3. Return the fresh data
    return NextResponse.json({
      items: validatedCars,
      count: validatedCars.length,
      totalAmount,
      currency: 'USD',
      status: 'Validated'
    }, { status: 200 });

  } catch (error) {
    console.error('CART_VALIDATION_ERROR:', error);
    return NextResponse.json(
      { error: 'Failed to synchronize cart with database' },
      { status: 500 }
    );
  }
}