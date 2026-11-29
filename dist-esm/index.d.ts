/**
 * tauri-plugin-ad2mob — Google AdMob (Mobile Ads) for Tauri v2 apps.
 *
 * An independent community plugin bridging Google Mobile Ads, Google UMP
 * (consent) and iOS App Tracking Transparency into a single typed API.
 * Not affiliated with or endorsed by Google.
 *
 * @module
 */
import { type Unlisten } from './events.js';
import type { AdMobConfig, AdMobEventMap, AdMobEventName, AdMobStatus, ConfigureOptions, ConsentResult, ConsentStatus, InitializationResult, LoadAdOptions, SetBannerPositionOptions, ShowBannerOptions, ShowRewardedOptions, TrackingAuthorizationStatus } from './types.js';
export type { Unlisten } from './events.js';
export { AdMobError, isAdMobError, toAdMobError, type AdMobErrorCode, } from './errors.js';
export type * from './types.js';
/**
 * Public AdMob API. Every method is safe to call unconditionally:
 *
 * - On desktop, ad operations reject with the `UNSUPPORTED_PLATFORM` code
 *   while `initialize`, `configure`, `getStatus`, `destroy` and the status
 *   queries keep working.
 * - `initialize` is idempotent: calling it again never re-runs the native
 *   initialization.
 */
export declare const AdMob: {
    /**
     * Initializes the Google Mobile Ads SDK.
     *
     * When `isTesting` is enabled and no Ad Unit IDs are configured, the
     * official Google test IDs are used automatically.
     */
    initialize(options?: AdMobConfig): Promise<InitializationResult>;
    /** Configures application-level Ad Unit IDs (merged over previous values). */
    configure(options: ConfigureOptions): Promise<void>;
    /** `true` on Android and iOS, `false` on desktop platforms. */
    isSupported(): Promise<boolean>;
    /** Snapshot of the current plugin state. */
    getStatus(): Promise<AdMobStatus>;
    /** Runs the Google UMP consent flow (update + form when required). */
    requestConsent(): Promise<ConsentResult>;
    /** Returns the last known UMP consent status. */
    getConsentStatus(): Promise<ConsentStatus>;
    /** Requests iOS App Tracking Transparency authorization. */
    requestTrackingAuthorization(): Promise<TrackingAuthorizationStatus>;
    /** Returns the last known ATT status. */
    getTrackingAuthorizationStatus(): Promise<TrackingAuthorizationStatus>;
    /** Loads an interstitial. Resolves once the ad is ready to show. */
    loadInterstitial(options?: LoadAdOptions): Promise<void>;
    /**
     * Shows a previously loaded interstitial. Resolves once the user dismissed
     * the ad. Rejects with `AD_NOT_READY` when nothing is loaded.
     */
    showInterstitial(): Promise<void>;
    /** `true` when an interstitial is loaded and ready to show. */
    isInterstitialReady(): Promise<boolean>;
    /** Destroys the loaded interstitial, if any. */
    destroyInterstitial(): Promise<void>;
    /** Loads a rewarded ad. Resolves once the ad is ready to show. */
    loadRewarded(options?: LoadAdOptions): Promise<void>;
    /**
     * Shows a previously loaded rewarded ad. Resolves once the user dismissed
     * the ad; the reward is delivered through the `admob://rewarded-earned`
     * event from the real SDK callback.
     *
     * @param options Optional parameters such as `userId` and `customData` for Server-Side Verification (SSV).
     */
    showRewarded(options?: ShowRewardedOptions): Promise<void>;
    /** `true` when a rewarded ad is loaded and ready to show. */
    isRewardedReady(): Promise<boolean>;
    /** Destroys the loaded rewarded ad, if any. */
    destroyRewarded(): Promise<void>;
    /**
     * Loads and shows a native banner (never rendered inside the WebView DOM).
     * Defaults: `position: "bottom"`, `size: "adaptive"`.
     */
    showBanner(options?: ShowBannerOptions): Promise<void>;
    /** Hides the banner without destroying it. */
    hideBanner(): Promise<void>;
    /** `true` when the native banner is currently visible. */
    isBannerVisible(): Promise<boolean>;
    /** Moves a visible banner to another position. */
    setBannerPosition(options: SetBannerPositionOptions): Promise<void>;
    /** Destroys the native banner and frees its resources. */
    destroyBanner(): Promise<void>;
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
    on<E extends AdMobEventName>(event: E, handler: (payload: AdMobEventMap[E]) => void): Promise<Unlisten>;
    /**
     * Destroys every native ad resource (banner, interstitial, rewarded) and
     * resets the plugin state so it can be initialized again.
     */
    destroy(): Promise<void>;
};
export default AdMob;
export type { AdMobConfig, AdMobEventMap, AdMobEventName, AdMobPlatform, AdMobStatus, AdUnitIds, BannerPosition, BannerSize, ConfigureOptions, ConsentResult, ConsentStatus, InitializationResult, InitializedEvent, LoadAdOptions, Reward, SetBannerPositionOptions, ShowBannerOptions, TrackingAuthorizationResult, TrackingAuthorizationStatus, } from './types.js';
//# sourceMappingURL=index.d.ts.map