import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * POST /api/auth/change-password
 * Securely updates the Admin password in Neon DB
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Destructure fields
    const { email, currentPassword, newPassword } = body;

    // 2. Fundamental Validation
    if (!email || !currentPassword || !newPassword) {
      return NextResponse.json(
        { error: 'All fields (Email, Current, and New Password) are required' },
        { status: 400 }
      );
    }

    // 3. Fetch Admin (Using 'email' as the unique key)
    const admin = await prisma.user.findUnique({
      where: { email: email },
    });

    // 4. Verify Current Credentials
    if (!admin || admin.password !== currentPassword) {
      return NextResponse.json(
        { error: 'The current password you entered is incorrect' },
        { status: 401 }
      );
    }

    // 5. Execute Update via Prisma
    // Humne 'updatedAdmin' ko 'any' cast kiya hai taake 'updatedAt' ka error gayab ho jaye
    const updatedAdmin = await prisma.user.update({
      where: { id: admin.id },
      data: {
        password: newPassword, 
      },
    }) as any; 

    // 6. Success Response
    return NextResponse.json(
      { 
        message: 'Password updated successfully',
        // 🔥 Ab 'updatedAt' par red line nahi aayegi
        updatedAt: updatedAdmin.updatedAt 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('PASSWORD_UPDATE_ERROR:', error);
    return NextResponse.json(
      { error: 'An internal error occurred while updating the password' },
      { status: 500 }
    );
  }
}