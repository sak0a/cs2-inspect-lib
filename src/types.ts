import { WeaponPaint } from "./weapon-paints";
/**
 * Enhanced TypeScript types for CS2 Inspect URL library
 */

/**
 * Item rarity levels in CS2
 */
export enum ItemRarity {
    /** Stock/Default items */
    STOCK = 0,
    /** Consumer Grade (White) */
    CONSUMER_GRADE = 1,
    /** Industrial Grade (Light Blue) */
    INDUSTRIAL_GRADE = 2,
    /** Mil-Spec Grade (Blue) */
    MIL_SPEC_GRADE = 3,
    /** Restricted (Purple) */
    RESTRICTED = 4,
    /** Classified (Pink) */
    CLASSIFIED = 5,
    /** Covert (Red) */
    COVERT = 6,
    /** Contraband (Gold) */
    CONTRABAND = 7,
    /** Gold (Special) */
    GOLD = 99
}

/**
 * CS2 weapon definition indices, generated from scripts/data/csgo-items.json.
 * Regenerate with npm run generate:weapon-paints; existing names are preserved.
 */
export enum WeaponType {
    DESERT_EAGLE = 1,
    DUAL_BERETTAS = 2,
    FIVE_SEVEN = 3,
    GLOCK_18 = 4,
    TEC_9 = 30,
    P2000 = 32,
    P250 = 36,
    USP_S = 61,
    CZ75_AUTO = 63,
    R8_REVOLVER = 64,
    AK_47 = 7,
    AUG = 8,
    AWP = 9,
    FAMAS = 10,
    G3SG1 = 11,
    GALIL_AR = 13,
    M4A4 = 16,
    SCAR_20 = 38,
    SG_553 = 39,
    SSG_08 = 40,
    M4A1_S = 60,
    MAC_10 = 17,
    MP5_SD = 23,
    MP7 = 33,
    MP9 = 34,
    P90 = 19,
    PP_BIZON = 26,
    UMP_45 = 24,
    MAG_7 = 27,
    NOVA = 35,
    SAWED_OFF = 29,
    XM1014 = 25,
    M249 = 14,
    NEGEV = 28,
    KNIFE_CT = 42,
    KNIFE_T = 59,
    BAYONET = 500,
    BOWIE = 514,
    BUTTERFLY = 515,
    CLASSIC = 503,
    FALCHION = 512,
    FLIP = 505,
    GUT = 506,
    HUNTSMAN = 509,
    KARAMBIT = 507,
    M9_BAYONET = 508,
    NAVAJA = 520,
    NOMAD = 521,
    PARACORD = 517,
    SHADOW_DAGGERS = 516,
    SKELETON = 525,
    STILETTO = 522,
    SURVIVAL = 518,
    TALON = 523,
    URSUS = 519,
    GLOVES_CT = 5029,
    GLOVES_T = 5028,
    GLOVES_BLOODHOUND = 5027,
    GLOVES_SPORT = 5030,
    GLOVES_DRIVER = 5031,
    GLOVES_HAND_WRAPS = 5032,
    GLOVES_MOTO = 5033,
    GLOVES_SPECIALIST = 5034,
    GLOVES_HYDRA = 5035,
    ZEUS = 31,
    FLASHBANG = 43,
    HIGH_EXPLOSIVE_GRENADE = 44,
    SMOKE_GRENADE = 45,
    MOLOTOV = 46,
    DECOY_GRENADE = 47,
    INCENDIARY_GRENADE = 48,
    C4_EXPLOSIVE = 49,
    MEDI_SHOT = 57,
    KUKRI_KNIFE = 526,
    BROKEN_FANG_GLOVES = 4725,
}

/**
 * Sticker/Keychain/Variation data structure
 */
export interface Sticker {
    /** Sticker slot position (0-4) */
    slot: number;
    /** Sticker ID from game files */
    sticker_id: number;
    /** Wear value (0.0-1.0) */
    wear?: number;
    /** Scale multiplier (typically 0.1-2.0) */
    scale?: number;
    /** Rotation in degrees (-180 to 180) */
    rotation?: number;
    /** Tint/color ID */
    tint_id?: number;
    /** X-axis offset */
    offset_x?: number;
    /** Y-axis offset */
    offset_y?: number;
    /** Z-axis offset */
    offset_z?: number;
    /** Pattern ID */
    pattern?: number;
    /** Highlight reel ID */
    highlight_reel?: number;
    /** Wrapped sticker ID */
    wrapped_sticker?: number;
}

/**
 * Complete CS2 item data structure matching CEconItemPreviewDataBlock
 */
export interface EconItem {
    /** Steam account ID */
    accountid?: number;
    /** Item ID (uint64) */
    itemid?: number | bigint;
    /** Weapon definition index */
    defindex: number | WeaponType;
    /** Paint/skin index */
    paintindex: number | WeaponPaint;
    /** Item rarity */
    rarity?: ItemRarity | number;
    /** Item quality */
    quality?: number;
    /** Paint wear value (0.0-1.0) */
    paintwear: number;
    /** Paint seed/pattern */
    paintseed: number;
    /** StatTrak™ kill eater score type */
    killeaterscoretype?: number;
    /** StatTrak™ kill count */
    killeatervalue?: number;
    /** Compatibility alias for the last entry in customnames */
    customname?: string;
    /** Custom names (September 2026 protocol); takes precedence when encoding */
    customnames?: string[];
    /** Pet food expiration timestamp (uint32) */
    pet_food_expiration_date?: number;
    /** Opaque item data; preserved without interpretation */
    blobdata?: Uint8Array;
    /** Applied stickers */
    stickers?: Sticker[];
    /** Inventory position */
    inventory?: number;
    /** Item origin */
    origin?: number;
    /** Quest ID */
    questid?: number;
    /** Drop reason */
    dropreason?: number;
    /** Music kit index */
    musicindex?: number;
    /** Entity index (signed int32) */
    entindex?: number;
    /** Pet index */
    petindex?: number;
    /** Keychains/charms */
    keychains?: Sticker[];
    /** Style variation */
    style?: number;
    /** Style variations */
    variations?: Sticker[];
    /** Upgrade level */
    upgrade_level?: number;
}

/**
 * Analyzed inspect URL structure
 */
export interface AnalyzedInspectURL {
    /** Original input URL */
    original_url: string;
    /** Cleaned/normalized URL */
    cleaned_url: string;
    /** URL type classification */
    url_type: 'masked' | 'unmasked';
    /** Whether URL uses %20 encoding */
    is_quoted: boolean;
    /** Market listing ID (for unmasked URLs) */
    market_id?: string;
    /** Steam user ID (for unmasked URLs) */
    owner_id?: string;
    /** Asset ID (for unmasked URLs) */
    asset_id?: string;
    /** Class ID (for unmasked URLs) */
    class_id?: string;
    /** Hex-encoded protobuf data (for masked URLs) */
    hex_data?: string;
}

/**
 * Validation result structure
 */
export interface ValidationResult {
    /** Whether validation passed */
    valid: boolean;
    /** Array of validation error messages */
    errors: string[];
    /** Array of validation warnings */
    warnings?: string[];
}

/**
 * Steam client configuration options
 */
/**
 * Persists Steam refresh tokens between logins (for example in Redis or a database).
 * Keys are lower-cased account names, or "default".
 */
export interface SteamTokenStore {
    get(key: string): string | null | undefined | Promise<string | null | undefined>;
    set(key: string, token: string): void | Promise<void>;
    delete?(key: string): void | Promise<void>;
}

export interface SteamClientConfig {
    /** Steam account name for authentication */
    username?: string;
    /** Steam password for authentication */
    password?: string;
    /**
     * Steam Mobile Authenticator shared secret (base64). Steam Guard codes are generated
     * from it automatically, so accounts with the mobile authenticator log in unattended.
     */
    sharedSecret?: string;
    /** Path to an unencrypted Steam Desktop Authenticator .maFile (alternative to sharedSecret) */
    maFile?: string;
    /** Steam refresh token. Logs in without password or Steam Guard; tried before the password */
    refreshToken?: string;
    /**
     * Where refresh tokens are saved and reused: a directory path or a custom store.
     * After the first password login, later logins need no password or Steam Guard code.
     * Keep a token directory out of version control. Empty disables (default)
     */
    tokenStore?: string | SteamTokenStore;
    /** Timeout per Steam login attempt in milliseconds (default: 30000) */
    loginTimeout?: number;
    /** Steam API key (optional, for enhanced functionality) */
    apiKey?: string;
    /** Rate limiting delay between requests in milliseconds (default: 1500) */
    rateLimitDelay?: number;
    /** Maximum queue size for inspect requests (default: 100) */
    maxQueueSize?: number;
    /** Request timeout in milliseconds (default: 10000) */
    requestTimeout?: number;
    /** Queue timeout in milliseconds (default: 30000) */
    queueTimeout?: number;
    /** Enable Steam client (default: false) */
    enabled?: boolean;
    /** Enable debug logging (default: false) */
    enableLogging?: boolean;
}

/**
 * Library configuration options
 */
export interface CS2InspectConfig {
    /** Enable input validation (default: true) */
    validateInput?: boolean;
    /** Maximum allowed URL length (default: 2048) */
    maxUrlLength?: number;
    /** Maximum UTF-8 bytes per custom name (default: 100) */
    maxCustomNameLength?: number;
    /** Enable debug logging (default: false) */
    enableLogging?: boolean;
    /** Steam client configuration for unmasked URL support */
    steamClient?: SteamClientConfig;
}

/**
 * Default Steam client configuration
 */
export const DEFAULT_STEAM_CONFIG: Required<SteamClientConfig> = {
    username: '',
    password: '',
    sharedSecret: '',
    maFile: '',
    refreshToken: '',
    tokenStore: '',
    loginTimeout: 30000,
    apiKey: '',
    rateLimitDelay: 1500,
    maxQueueSize: 100,
    requestTimeout: 10000,
    queueTimeout: 30000,
    enabled: false,
    enableLogging: false
};

/**
 * Whether a Steam client config has enough credentials to attempt a login:
 * a refresh token, or a username with a password or a token store holding a saved token.
 */
export function hasSteamCredentials(config: SteamClientConfig = {}): boolean {
    return Boolean(config.refreshToken) ||
        (Boolean(config.username) && (Boolean(config.password) || Boolean(config.tokenStore)));
}

/**
 * Default configuration
 */
export const DEFAULT_CONFIG: Required<CS2InspectConfig> = {
    validateInput: true,
    maxUrlLength: 2048,
    maxCustomNameLength: 100,
    enableLogging: false,
    steamClient: DEFAULT_STEAM_CONFIG
};

/**
 * Type guard to check if a value is a valid WeaponType
 */
export function isWeaponType(value: any): value is WeaponType {
    return typeof value === 'number' && Object.values(WeaponType).includes(value);
}

/**
 * Type guard to check if a value is a valid ItemRarity
 */
export function isItemRarity(value: any): value is ItemRarity {
    return typeof value === 'number' && Object.values(ItemRarity).includes(value);
}

/**
 * Steam client connection status
 */
export enum SteamClientStatus {
    DISCONNECTED = 'disconnected',
    CONNECTING = 'connecting',
    CONNECTED = 'connected',
    READY = 'ready',
    ERROR = 'error'
}

/**
 * Steam inspect queue item
 */
export interface SteamInspectQueueItem {
    /** Analyzed inspect URL information */
    inspectData: AnalyzedInspectURL;
    /** Promise resolve function */
    resolve: (value: any) => void;
    /** Promise reject function */
    reject: (reason?: any) => void;
    /** Timestamp when item was added to queue */
    timestamp: number;
}

/**
 * Steam client events
 */
export interface SteamClientEvents {
    ready: () => void;
    disconnected: (reason?: any) => void;
    error: (error: { type: string; error: Error }) => void;
    serverConnectionStatus: (status: any) => void;
}

/**
 * Steam inspect result with additional metadata
 */
export interface SteamInspectResult extends EconItem {
    /** Original inspect URL */
    inspectUrl: string;
    /** Queue status information */
    queueStatus: {
        length: number;
    };
    /** Steam-specific metadata */
    steamMetadata?: {
        /** Time taken to fetch from Steam */
        fetchTime?: number;
    };
}

/**
 * Type guard to check if a value is a valid Sticker
 */
export function isValidSticker(value: any): value is Sticker {
    return (
        typeof value === 'object' &&
        value !== null &&
        typeof value.slot === 'number' &&
        typeof value.sticker_id === 'number'
    );
}
