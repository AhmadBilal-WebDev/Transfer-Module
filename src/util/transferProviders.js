/** Canonical transfer provider codes. */
export const TRANSFER_PROVIDER_CODES = {
  custom: 'C00T0001T',
  hotelbeds: 'H00T0002B',
};

/**
 * Transfer provider name ↔ code aliases.
 * Match either name OR code (case-insensitive).
 */
export const TRANSFER_PROVIDER_ALIASES = {
  custom: ['custom', TRANSFER_PROVIDER_CODES.custom],
  hotelbeds: ['hotelbeds', TRANSFER_PROVIDER_CODES.hotelbeds],
};

/**
 * True if `provider` equals the given provider name OR its code.
 *
 * @param {string|null|undefined|Array<string|null|undefined>} provider
 *        Single value, or multiple candidate fields (OR across them),
 *        e.g. `[detail.provider, detail.transfer_type_code]`.
 * @param {keyof typeof TRANSFER_PROVIDER_ALIASES} name
 * @returns {boolean}
 *
 * @example
 * isTransferProvider(detail.provider, 'custom')
 * // true when provider is "custom" || "C00T0001T"
 *
 * isTransferProvider(detail.provider, 'hotelbeds')
 * // true when provider is "hotelbeds" || "H00T0002B"
 */
export function isTransferProvider(provider, name) {
  const key = String(name ?? '').trim().toLowerCase();
  const aliases = TRANSFER_PROVIDER_ALIASES[key];
  const aliasList = aliases?.length ? aliases : key ? [key] : [];
  if (!aliasList.length) return false;

  const normalizedAliases = aliasList.map((alias) => String(alias).trim().toLowerCase());
  const values = Array.isArray(provider) ? provider : [provider];

  return values.some((raw) => {
    const value = String(raw ?? '').trim().toLowerCase();
    if (!value) return false;
    // name || code
    return normalizedAliases.some((alias) => alias === value);
  });
}
