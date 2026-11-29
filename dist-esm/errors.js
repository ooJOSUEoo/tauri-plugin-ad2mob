/**
 * Typed errors for `tauri-plugin-ad2mob`.
 *
 * Rust commands reject invokes with `{ code, message }`; these helpers turn
 * any rejection into an `AdMobError` with a stable `AdMobErrorCode`.
 */
/** Error thrown by every `AdMob.*` method when a command is rejected. */
export class AdMobError extends Error {
    constructor(code, message) {
        super(message);
        this.name = 'AdMobError';
        this.code = code;
    }
}
/** Type guard for `AdMobError` instances. */
export function isAdMobError(error) {
    return error instanceof AdMobError;
}
/** Normalizes unknown rejection values into an `AdMobError`. */
export function toAdMobError(error) {
    if (error instanceof AdMobError) {
        return error;
    }
    if (typeof error === 'object' && error !== null) {
        const candidate = error;
        if (typeof candidate.code === 'string') {
            return new AdMobError(candidate.code, typeof candidate.message === 'string' ? candidate.message : String(error));
        }
        if (typeof candidate.message === 'string') {
            return new AdMobError('NATIVE_ERROR', candidate.message);
        }
    }
    if (typeof error === 'string' && error.length > 0) {
        return new AdMobError('NATIVE_ERROR', error);
    }
    return new AdMobError('NATIVE_ERROR', 'unknown AdMob plugin error');
}
//# sourceMappingURL=errors.js.map