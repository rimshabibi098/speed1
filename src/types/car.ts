/**
 * Automotive Data Definitions
 * Strict typing for the Drive Select Fleet.
 */

export type CarStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'MAINTENANCE';

export type FuelType = 'PETROL' | 'DIESEL' | 'ELECTRIC' | 'HYBRID';

export type Transmission = 'AUTOMATIC' | 'MANUAL' | 'PDK' | 'SEQUENTIAL';

export interface Car {
  id: string;
  vin: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  
  // Technical Specs
  transmission: Transmission;
  fuelType: FuelType;
  horsepower: number;
  exteriorColor: string;
  interiorColor: string;
  
  // Media & Content
  mainImage: string;
  gallery: string[]; // Array of image URLs
  description: string;
  features: string[]; // e.g., ["Carbon Ceramic Brakes", "Sport Exhaust"]
  
  // Status & Metadata
  status: CarStatus;
  isFeatured: boolean;
  createdAt: string | Date;
  updatedAt: string | Date;
}

/**
 * Filter State Type
 * Used by useFilters.ts and the Search API
 */
export interface CarFilters {
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  status?: CarStatus;
  search?: string;
}

/**
 * Summary Type for Grid View
 * Optimized for performance (doesn't load heavy descriptions/galleries)
 */
export type CarSummary = Pick<
  Car, 
  'id' | 'brand' | 'model' | 'year' | 'price' | 'mainImage' | 'slug' | 'status'
>;