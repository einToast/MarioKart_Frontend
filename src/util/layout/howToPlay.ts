import i18n, { loadLanguage } from "../../i18n";
import { getBaseLanguage, translationLanguages } from "../../i18n/languages";
import { pruneTranslations, sanitizeTranslations } from "../../i18n/translatable";
import { HowToPlay, HowToPlayRule, HowToPlayRuleRow, TextTranslation } from "../api/config/interfaces";

export const MAX_RULES = 30;
export const MAX_RULE_TEXT_LENGTH = 200;
export const MAX_VIDEO_URL_LENGTH = 200;
export const DEFAULT_VIDEO_URL = 'https://www.youtube.com/watch?v=3p25Jjj6UGA';

const YOUTUBE_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com']);
const VIDEO_ID = /^[\w-]{11}$/;

const parseWebUrl = (url: string): URL | null => {
    const trimmed = url.trim();
    try {
        return new URL(/^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`);
    } catch {
        return null;
    }
};

const videoIdOf = (url: URL): string | null => {
    const [, first, second] = url.pathname.split('/');
    if (url.hostname === 'youtu.be') {
        return first;
    }
    if (!YOUTUBE_HOSTS.has(url.hostname)) {
        return null;
    }
    if (url.pathname === '/watch') {
        return url.searchParams.get('v');
    }
    return first === 'embed' || first === 'shorts' ? second : null;
};

export const youtubeEmbedUrl = (url: string): string | null => {
    const parsed = parseWebUrl(url);
    const videoId = parsed && videoIdOf(parsed);
    return videoId && VIDEO_ID.test(videoId) ? `https://www.youtube.com/embed/${videoId}` : null;
};

const rulesIn = (language: string): string[] => {
    const rules: unknown = i18n.t('howToPlay.rules', { lng: language, returnObjects: true });
    return Array.isArray(rules) ? rules.filter((rule): rule is string => typeof rule === 'string') : [];
};

export const defaultHowToPlay = async (): Promise<HowToPlay> => {
    await Promise.all(translationLanguages().map(language => loadLanguage(language)));
    const translatedRules = translationLanguages().map(language => [language, rulesIn(language)] as const);
    return {
        videoUrl: DEFAULT_VIDEO_URL,
        rules: rulesIn(getBaseLanguage()).map((text, index) => {
            const translations = Object.fromEntries(translatedRules
                .filter(([, rules]) => rules[index])
                .map(([language, rules]) => [language, { text: rules[index] }]));
            return Object.keys(translations).length > 0 ? { text, translations } : { text };
        }),
    };
};

let nextRuleRowKey = 0;
export const toRuleRow = (rule: HowToPlayRule): HowToPlayRuleRow => ({ key: nextRuleRowKey++, rule });

const sanitizeRule = (raw: unknown): HowToPlayRule | null => {
    if (typeof raw !== 'object' || raw === null) {
        return null;
    }
    const candidate = raw as Record<string, unknown>;
    if (typeof candidate.text !== 'string') {
        return null;
    }
    const rule: HowToPlayRule = { text: candidate.text.slice(0, MAX_RULE_TEXT_LENGTH) };
    const translations = sanitizeTranslations<TextTranslation>(candidate.translations, { text: { maxLength: MAX_RULE_TEXT_LENGTH } });
    return translations ? { ...rule, translations } : rule;
};

export const parseHowToPlay = (json: string | null | undefined): HowToPlay | null => {
    if (!json) {
        return null;
    }
    try {
        const parsed = JSON.parse(json) as { videoUrl?: unknown; rules?: unknown } | null;
        if (!Array.isArray(parsed?.rules)) {
            return null;
        }
        return {
            videoUrl: typeof parsed.videoUrl === 'string' ? parsed.videoUrl.slice(0, MAX_VIDEO_URL_LENGTH) : '',
            rules: parsed.rules
                .slice(0, MAX_RULES)
                .map(sanitizeRule)
                .filter((rule): rule is HowToPlayRule => rule !== null),
        };
    } catch {
        return null;
    }
};

export const serializeHowToPlay = (howToPlay: HowToPlay): string => JSON.stringify({
    videoUrl: howToPlay.videoUrl,
    rules: howToPlay.rules.map(({ translations, ...rule }) => {
        const pruned = pruneTranslations(translations);
        return pruned ? { ...rule, translations: pruned } : rule;
    }),
});
