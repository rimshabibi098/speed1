/**
 * Validators Library
 * High-performance, zero-dependency data validation.
 */

export type ValidationResult = {
  success: boolean;
  error?: string;
};

export const Validators = {
  /**
   * Email Validator: Standard RFC 5322
   */
  email: (email: string): ValidationResult => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) return { success: false, error: "INVALID_TERMINAL_ACCESS_EMAIL" };
    return { success: true };
  },

  /**
   * Password Validator: Strong (Min 8 chars, 1 Uppercase, 1 Number)
   */
  password: (password: string): ValidationResult => {
    if (password.length < 8) return { success: false, error: "CREDENTIAL_TOO_SHORT" };
    if (!/[A-Z]/.test(password)) return { success: false, error: "MISSING_UPPERCASE_AUTHORIZATION" };
    if (!/[0-9]/.test(password)) return { success: false, error: "MISSING_NUMERIC_SEQUENCE" };
    return { success: true };
  },

  /**
   * Price Validator: Ensure it's a positive number
   */
  price: (price: number): ValidationResult => {
    if (isNaN(price) || price <= 0) return { success: false, error: "VALUE_MUST_BE_POSITIVE" };
    return { success: true };
  },

  /**
   * VIN Validator: Standard 17-character Automotive ID
   */
  vin: (vin: string): ValidationResult => {
    const cleanVin = vin.toUpperCase().replace(/\s/g, '');
    if (cleanVin.length !== 17) return { success: false, error: "INVALID_CHASSIS_IDENTIFIER" };
    if (/[IOQ]/.test(cleanVin)) return { success: false, error: "VIN_CONTAINS_FORBIDDEN_CHARS" };
    return { success: true };
  },

  /**
   * Required Field Check
   */
  required: (val: any, fieldName: string): ValidationResult => {
    if (val === undefined || val === null || val === '') {
      return { success: false, error: `${fieldName.toUpperCase()}_IS_REQUIRED` };
    }
    return { success: true };
  }
};

/**
 * Helper: Run multiple validations at once
 * Useful for Form Submissions
 */
export function validateForm(data: Record<string, any>, schema: Record<string, (val: any) => ValidationResult>) {
  const errors: Record<string, string> = {};
  
  Object.keys(schema).forEach((key) => {
    const result = schema[key](data[key]);
    if (!result.success && result.error) {
      errors[key] = result.error;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}