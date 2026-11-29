/**
 * tauri-plugin-ad2mob — Google AdMob (Mobile Ads) for Tauri v2 apps.
 *
 * An independent community plugin bridging Google Mobile Ads, Google UMP
 * (consent) and iOS App Tracking Transparency into a single typed API.
 * Not affiliated with or endorsed by Google.
 *
 * @module
 */
import { invoke } from '@tauri-apps/api/core';
import { toAdMobError } from './errors.js';
import { on } from './events.js';
export { AdMobError, isAdMobError, toAdMobError, } from './errors.js';
/**
 * Runs a plugin command and converts rejections into `AdMobError`.
 * Kept in one place so every method shares identical error semantics.
 */
async function call(command, args) {
    try {
        return await invoke(`plugin:ad2mob|${command}`, args);
    }
    catch (error) {
        throw toAdMobError(error);
    }
}
/**
 * Public AdMob API. Every method is safe to call unconditionally:
 *
 * - On desktop, ad operations reject with the `UNSUPPORTED_PLATFORM` code
 *   while `initialize`, `configure`, `getStatus`, `destroy` and the status
 *   queries keep working.
 * - `initialize` is idempotent: calling it again never re-runs the native
 *   initialization.
 */
export const AdMob = {
    /**
     * Initializes the Google Mobile Ads SDK.
     *
     * When `isTesting` is enabled and no Ad Unit IDs are configured, the
     * official Google test IDs are used automatically.
     */
    initialize(options) {
        return call('initialize', { options: options ?? {} });
    },
    /** Configures application-level Ad Unit IDs (merged over previous values). */
    configure(options) {
        return call('configure', { options });
    },
    /** `true` on Android and iOS, `false` on desktop platforms. */
    isSupported() {
        return call('is_supported');
    },
    /** Snapshot of the current plugin state. */
    getStatus() {
        return call('get_status');
    },
    /** Runs the Google UMP consent flow (update + form when required). */
    requestConsent() {
        return call('request_consent');
    },
    /** Returns the last known UMP consent status. */
    getConsentStatus() {
        return call('get_consent_status').then((result) => result.status);
    },
    /** Requests iOS App Tracking Transparency authorization. */
    requestTrackingAuthorization() {
        return call('request_tracking_authorization').then((result) => result.status);
    },
    /** Returns the last known ATT status. */
    getTrackingAuthorizationStatus() {
        return call('get_tracking_authorization_status').then((result) => result.status);
    },
    /** Loads an interstitial. Resolves once the ad is ready to show. */
    loadInterstitial(options) {
        return call('load_interstitial', { options: options ?? {} });
    },
    /**
     * Shows a previously loaded interstitial. Resolves once the user dismissed
     * the ad. Rejects with `AD_NOT_READY` when nothing is loaded.
     */
    showInterstitial() {
        return call('show_interstitial');
    },
    /** `true` when an interstitial is loaded and ready to show. */
    isInterstitialReady() {
        return call('is_interstitial_ready');
    },
    /** Destroys the loaded interstitial, if any. */
    destroyInterstitial() {
        return call('destroy_interstitial');
    },
    /** Loads a rewarded ad. Resolves once the ad is ready to show. */
    loadRewarded(options) {
        return call('load_rewarded', { options: options ?? {} });
    },
    /**
     * Shows a previously loaded rewarded ad. Resolves once the user dismissed
     * the ad; the reward is delivered through the `admob://rewarded-earned`
     * event from the real SDK callback.
     *
     * @param options Optional parameters such as `userId` and `customData` for Server-Side Verification (SSV).
     */
    showRewarded(options) {
        return call('show_rewarded', { options: options ?? {} });
    },
    /** `true` when a rewarded ad is loaded and ready to show. */
    isRewardedReady() {
        return call('is_rewarded_ready');
    },
    /** Destroys the loaded rewarded ad, if any. */
    destroyRewarded() {
        return call('destroy_rewarded');
    },
    /**
     * Loads and shows a native banner (never rendered inside the WebView DOM).
     * Defaults: `position: "bottom"`, `size: "adaptive"`.
     */
    showBanner(options) {
        return call('show_banner', { options: options ?? {} });
    },
    /** Hides the banner without destroying it. */
    hideBanner() {
        return call('hide_banner');
    },
    /** `true` when the native banner is currently visible. */
    isBannerVisible() {
        return call('is_banner_visible');
    },
    /** Moves a visible banner to another position. */
    setBannerPosition(options) {
        return call('set_banner_position', { options });
    },
    /** Destroys the native banner and frees its resources. */
    destroyBanner() {
        return call('destroy_banner');
    },
    /**
     * Subscribes to a plugin event. Returns an awaitable `unlisten` function.
     *
     * ```ts
     * const unlisten = await AdMob.on('admob://rewarded-earned', ({ payload }) => {
     *   const reward: Reward = payload
     *   console.log(`+${payload.amount} ${payload.type}`)
     * })
     * ```
     */
    on(event, handler) {
        return on(event, handler);
    },
    /**
     * Destroys every native ad resource (banner, interstitial, rewarded) and
     * resets the plugin state so it can be initialized again.
     */
    destroy() {
        return call('destroy');
    },
};
export default AdMob;
//# sourceMappingURL=index.js.map