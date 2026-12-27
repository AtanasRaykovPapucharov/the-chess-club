import { useI18n } from 'vue-i18n'

/** t() for interface strings, tx() for content objects shaped like { bg, en }. */
export function useTx () {
  const { t, locale } = useI18n()
  return { t, locale, tx: (o) => o ? (o[locale.value] ?? o.en ?? '') : '' }
}
