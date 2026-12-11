import type { Dict, LocaleCode } from "./types";
import en from "../../i18n/locales/en-US.json";

/**
 * English is the default and fallback pack; other locales load on demand.
 */
const LOADERS: Record<LocaleCode, () => Promise<Dict>> = {
  "zh-CN": () => import("../../i18n/locales/zh-CN.json").then((m) => m.default as Dict),
  "en-US": () => Promise.resolve(en as Dict),
  "es-ES": () => import("../../i18n/locales/es-ES.json").then((m) => m.default as Dict),
  "fr-FR": () => import("../../i18n/locales/fr-FR.json").then((m) => m.default as Dict),
  "ja-JP": () => import("../../i18n/locales/ja-JP.json").then((m) => m.default as Dict),
  "ko-KR": () => import("../../i18n/locales/ko-KR.json").then((m) => m.default as Dict),
  "ru-RU": () => import("../../i18n/locales/ru-RU.json").then((m) => m.default as Dict),
  "zh-TW": () => import("../../i18n/locales/zh-TW.json").then((m) => m.default as Dict),
};

const PACKS: Partial<Record<LocaleCode, Dict>> = { "en-US": en as Dict };
const PENDING: Partial<Record<LocaleCode, Promise<Dict>>> = {};

/** 加载并缓存语言包；重复调用共享同一条 promise，失败不缓存可重试。 */
export function ensurePack(locale: LocaleCode): Promise<Dict> {
  const got = PACKS[locale];
  if (got) return Promise.resolve(got);
  const inflight = PENDING[locale];
  if (inflight) return inflight;
  const p = LOADERS[locale]()
    .then((d) => {
      PACKS[locale] = d;
      delete PENDING[locale];
      return d;
    })
    .catch((e) => {
      delete PENDING[locale];
      throw e;
    });
  PENDING[locale] = p;
  return p;
}

export function packOf(locale: LocaleCode): Dict {
  return PACKS[locale] ?? PACKS["en-US"]!;
}

export function fallbackPack(): Dict {
  return PACKS["en-US"]!;
}

export { lookup, interpolate } from "trm-ui";
