import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * GET /api/cars
 * Fetches the entire inventory from Neon DB.
 */
export async function GET() {
  try {
    const cars = await prisma.car.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(cars, { status: 200 });
  } catch (error) {
    console.error('DATABASE_GET_ERROR:', error);
    return NextResponse.json(
      { error: 'Failed to fetch inventory' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/cars
 * Creates a new vehicle record in the database.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Schema ke mutabiq fields extract karein
    const { 
      brand, 
      model, 
      year, 
      price, 
      category, 
      mainImage, 
      transmission, 
      fuelType, 
      engine, 
      horsepower, 
      description,
      slug 
    } = body;

    // 1. Basic Validation (Zaroori fields check karein)
    if (!brand || !model || !price || !slug) {
      return NextResponse.json(
        { error: 'Missing required vehicle specifications (brand, model, price, slug)' },
        { status: 400 }
      );
    }

    // 2. Prisma 6 Insert Operation
    const newCar = await prisma.car.create({
      data: {
        brand,
        model,
        year: Number(year) || 2024,
        price: Number(price),
        slug: slug, // Unique hona chahiye
        mainImage: mainImage || '',
        transmission: transmission || 'Automatic',
        fuelType: fuelType || 'Petrol',
        engine: engine || 'V6',
        horsepower: Number(horsepower) || 0,
        description: description || '',
        category: category || 'LUXURY', // Enum se match karna chahiye
      },
    });

    return NextResponse.json(
      { message: 'Vehicle added successfully', car: newCar },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('DATABASE_POST_ERROR:', error);
    
    // Agar slug duplicate ho toh uska handle karein
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'A car with this slug already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create vehicle record' },
      { status: 500 }
    );
  }
}