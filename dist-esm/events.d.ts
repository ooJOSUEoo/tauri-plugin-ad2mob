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
import type { AdMobEventMap, AdMobEventName } from './types.js';
/** Function that removes a listener once (awaitable). */
export type Unlisten = () => Promise<void>;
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
export declare function on<E extends AdMobEventName>(event: E, handler: (payload: AdMobEventMap[E]) => void): Promise<Unlisten>;
/** @internal test helper: resets the cached platform detection. */
export declare function __resetEventChannelCache(): void;
//# sourceMappingURL=events.d.ts.map