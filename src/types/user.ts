/**
 * User & Authorization Definitions
 * Security-first typing for Drive Select.
 */

export type UserRole = 'ADMIN' | 'CLIENT' | 'GUEST';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  
  // Profile Metadata
  avatar?: string;
  phoneNumber?: string;
  
  // Security & Audit
  createdAt: string | Date;
  lastLogin?: string | Date;
  
  // Preferences (Optional)
  preferences?: {
    currency: 'USD' | 'GBP' | 'EUR';
    notifications: boolean;
    savedBrands: string[];
  };
}

/**
 * Session Type
 * Used by useAuth.ts and lib/auth.ts to define the JWT payload.
 */
export interface AuthSession {
  user: Pick<User, 'id' | 'email' | 'name' | 'role'>;
  expires: string | Date;
  iat: number; // Issued at (Unix timestamp)
}

/**
 * Login/Register Payload
 * Used for form validation in your Server Actions.
 */
export interface AuthPayload {
  email: string;
  password?: string; // Optional for OAuth or passwordless flows
}