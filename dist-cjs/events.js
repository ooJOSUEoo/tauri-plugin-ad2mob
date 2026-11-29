"use strict";
/**
 * Event subscription for `tauri-plugin-ad2mob`.
 *
 * Two delivery paths exist by design:
 *
 * - Android/iOS: the native layer triggers `admob://*` events through the
 *   Tauri plugin event channel; guests subscribe with `addPluginListener`.
 * - Desktop: the plugin has no native layer, so the Rust core emits the events
 *   on the global event system and guests subscribe with `listen`.
 *
 * `AdMob.on()` picks the right mechanism transparently and returns an
 * awaitable `unlisten` function so listeners never outlive their use.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.on = on;
exports.__resetEventChannelCache = __resetEventChannelCache;
const core_1 = require("@tauri-apps/api/core");
const event_1 = require("@tauri-apps/api/event");
let cachedAdsSupport = null;
/**
 * `true` when the current platform runs ads natively (Android/iOS) and the
 * plugin event channel is therefore the active delivery path.
 */
async function usesPluginChannel() {
    if (cachedAdsSupport === null) {
        try {
            cachedAdsSupport = await (0, core_1.invoke)('plugin:ad2mob|is_supported');
        }
        catch {
            cachedAdsSupport = false;
        }
    }
    return cachedAdsSupport;
}
/**
 * Subscribes to a plugin event.
 *
 * ```ts
 * const unlisten = await AdMob.on('admob://rewarded-earned', ({ payload }) => {
 *   console.log(`Reward: ${payload.amount} ${payload.type}`)
 * })
 *
 * // later:
 * await unlisten()
 * ```
 */
async function on(event, handler) {
    if (await usesPluginChannel()) {
        const listener = await (0, core_1.addPluginListener)('ad2mob', event, handler);
        return async () => {
            await listener.unregister();
        };
    }
    const unlisten = await (0, event_1.listen)(event, (tauriEvent) => {
        handler(tauriEvent.payload);
    });
    return async () => {
        unlisten();
    };
}
/** @internal test helper: resets the cached platform detection. */
function __resetEventChannelCache() {
    cachedAdsSupport = null;
}
//# sourceMappingURL=events.js.map