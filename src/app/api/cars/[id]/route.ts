import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/cars/[id]
 * Fetch specific vehicle details for the dynamic route.
 */
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    const car = await prisma.car.findUnique({
      where: { id },
    });

    if (!car) {
      return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
    }

    return NextResponse.json(car, { status: 200 });
  } catch (error) {
    console.error('GET_CAR_ERROR:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

/**
 * PATCH /api/cars/[id]
 * Update vehicle specifications (Price, Category, etc.)
 */
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updatedCar = await prisma.car.update({
      where: { id },
      data: {
        ...body,
        // Ensure price is stored as a Number if it's passed in the body
        price: body.price ? Number(body.price) : undefined,
      },
    });

    return NextResponse.json(
      { message: 'Vehicle updated successfully', car: updatedCar },
      { status: 200 }
    );
  } catch (error) {
    console.error('UPDATE_CAR_ERROR:', error);
    return NextResponse.json({ error: 'Failed to update vehicle' }, { status: 500 });
  }
}

/**
 * DELETE /api/cars/[id]
 * Remove a vehicle from the Neon DB inventory.
 */
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    await prisma.car.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Vehicle removed from inventory' },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE_CAR_ERROR:', error);
    return NextResponse.json({ error: 'Failed to delete vehicle' }, { status: 500 });
  }
}