/**
 * Global Type Definitions
 * Centralized Exports for Drive Select
 */

// 1. Export Car-Related Entities
export * from './car';

// 2. Auth & User Definitions
export type UserRole = 'ADMIN' | 'CLIENT';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  lastLogin?: string | Date;
}

// 3. API Response Standard
// Ensures every fetch/server action returns a predictable "Strong" object
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  metadata?: {
    total?: number;
    page?: number;
    limit?: number;
  };
}

// 4. Form/UI Utility Types
export interface NavLink {
  name: string;
  href: string;
  icon?: string;
}

export interface SearchParams {
  [key: string]: string | string[] | undefined;
}