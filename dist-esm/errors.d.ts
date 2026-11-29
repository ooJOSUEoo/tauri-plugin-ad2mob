/**
 * Typed errors for `tauri-plugin-ad2mob`.
 *
 * Rust commands reject invokes with `{ code, message }`; these helpers turn
 * any rejection into an `AdMobError` with a stable `AdMobErrorCode`.
 */
/** Stable error codes shared with the Rust `Error` enum. */
export type AdMobErrorCode = 'NOT_INITIALIZED' | 'AD_NOT_READY' | 'LOAD_FAILED' | 'SHOW_FAILED' | 'INVALID_CONFIGURATION' | 'INVALID_ARGUMENT' | 'CONSENT_REQUIRED' | 'UNSUPPORTED_PLATFORM' | 'NATIVE_ERROR';
/** Error thrown by every `AdMob.*` method when a command is rejected. */
export declare class AdMobError extends Error {
    /** Stable machine readable error code. */
    readonly code: AdMobErrorCode;
    constructor(code: AdMobErrorCode, message: string);
}
/** Type guard for `AdMobError` instances. */
export declare function isAdMobError(error: unknown): error is AdMobError;
/** Normalizes unknown rejection values into an `AdMobError`. */
export declare function toAdMobError(error: unknown): AdMobError;
//# sourceMappingURL=errors.d.ts.map