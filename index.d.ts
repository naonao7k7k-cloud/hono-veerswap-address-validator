import type { MiddlewareHandler } from 'hono';
export interface ValidationResult { chain: string; valid: boolean; requiresMemo: boolean; reason?: string; }
export interface ValidatorOptions { chainField?: string; addressField?: string; memoField?: string; rejectInvalid?: boolean; }
export declare function veerswapAddressValidator(options?: ValidatorOptions): MiddlewareHandler;
export declare function validateAddress(chain: string, address: string, memo?: string): ValidationResult;
