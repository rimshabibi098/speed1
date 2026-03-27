import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * POST /api/auth/login
 * Handles Admin Authentication
 */
export async function POST(request: Request) {
  try {
    // 1. Parse JSON body
    const body = await request.json();
    
    // Aapke schema mein 'email' hai, isliye hum body se 'email' nikalenge
    const { email, password } = body;

    // 2. Validate Inputs
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and Password are required' },
        { status: 400 }
      );
    }

    // 3. Database Lookup via Prisma 6
    // Schema mein '@unique' field 'email' hai, isliye 'where' mein 'email' hi aayega
    const admin = await prisma.user.findUnique({
      where: { 
        email: email 
      },
    });

    // 4. Credential Verification
    if (!admin || admin.password !== password) {
      return NextResponse.json(
        { error: 'Invalid administrative credentials' },
        { status: 401 }
      );
    }

    // 5. Success Response
    return NextResponse.json({
      message: 'Authentication Successful',
      user: {
        id: admin.id,
        email: admin.email,
        role: admin.role
      }
    }, { status: 200 });

  } catch (error) {
    console.error('AUTH_ERROR:', error);
    return NextResponse.json(
      { error: 'Internal Server Error during authentication' },
      { status: 500 }
    );
  }
}