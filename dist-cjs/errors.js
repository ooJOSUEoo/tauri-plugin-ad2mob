"use strict";
/**
 * Typed errors for `tauri-plugin-ad2mob`.
 *
 * Rust commands reject invokes with `{ code, message }`; these helpers turn
 * any rejection into an `AdMobError` with a stable `AdMobErrorCode`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdMobError = void 0;
exports.isAdMobError = isAdMobError;
exports.toAdMobError = toAdMobError;
/** Error thrown by every `AdMob.*` method when a command is rejected. */
class AdMobError extends Error {
    constructor(code, message) {
        super(message);
        this.name = 'AdMobError';
        this.code = code;
    }
}
exports.AdMobError = AdMobError;
/** Type guard for `AdMobError` instances. */
function isAdMobError(error) {
    return error instanceof AdMobError;
}
/** Normalizes unknown rejection values into an `AdMobError`. */
function toAdMobError(error) {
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