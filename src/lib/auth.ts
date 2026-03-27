import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

// Ensure the secret is a Uint8Array for the 'jose' library
const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'secret-key-min-32-chars-long-ds-group-2026'
);

const TOKEN_NAME = 'ds_session_token';

/**
 * Encrypts a payload into a JWT
 */
export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(SECRET_KEY);
}

/**
 * Decrypts and verifies a JWT
 */
export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, SECRET_KEY, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    return null; // Return null if token is invalid or expired
  }
}

/**
 * Login: Sets the cookie in the browser
 */
export async function login(user: any) {
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const session = await encrypt({ user, expires });

  // Await cookies() - Mandatory in Next.js 16
  const cookieStore = await cookies();
  
  cookieStore.set(TOKEN_NAME, session, {
    expires,
    httpOnly: true, // Prevents XSS
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/', // Ensures cookie is available on all routes
  });
}

/**
 * Logout: Removes the session cookie
 */
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_NAME);
}

/**
 * Get Session: Retrieves and decrypts the current session
 */
export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get(TOKEN_NAME)?.value;
  if (!session) return null;
  return await decrypt(session);
}

/**
 * Update Session: Refreshes the expiration time (Used in Middleware)
 */
export async function updateSession(request: NextRequest) {
  const session = request.cookies.get(TOKEN_NAME)?.value;
  if (!session) return null;

  const parsed = await decrypt(session);
  if (!parsed) return null;

  // Extend expiration by another 24 hours
  parsed.expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  
  const res = NextResponse.next();
  res.cookies.set({
    name: TOKEN_NAME,
    value: await encrypt(parsed),
    httpOnly: true,
    expires: parsed.expires,
    path: '/',
  });
  
  return res;
}