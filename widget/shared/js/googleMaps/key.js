'use strict';

(function (window) {
  const MAPS_PATHS = {
    NEW: 'new',
    LEGACY: 'legacy',
    NONE: 'none',
  };

  /**
   * Which Google Maps key the plugin uses for every Google request, and which address suggestions
   * the control panel gives. Only `googleMapKeyV2` decides:
   * - it has a value: use it, and suggest addresses with Places API (New);
   * - it is absent (never saved; null counts as absent): use `googleMapKey`, and keep Google's
   *   Autocomplete;
   * - it is empty (saved, then cleared): no key, as for an app without one; Autocomplete stays.
   * @param {Object} [apiKeys] `context.apiKeys`
   * @returns {{key: (string|undefined), path: string}} the key to use and a `MAPS_PATHS`
   */
  const chooseGoogleMapsKey = (apiKeys) => {
    const keys = apiKeys || {};
    const newKey = keys.googleMapKeyV2;
    if (newKey === undefined || newKey === null) {
      return { key: keys.googleMapKey, path: MAPS_PATHS.LEGACY };
    }
    if (newKey) return { key: newKey, path: MAPS_PATHS.NEW };
    return { key: undefined, path: MAPS_PATHS.NONE };
  };

  let pageChoice = null;

  /**
   * Reads the keys once and keeps the choice for the life of the page, so the Maps loader, the
   * address field, the coordinates check and the missing-key hint always agree.
   * @returns {{key: (string|undefined), path: string}}
   */
  const getGoogleMapsKey = () => {
    if (!pageChoice) pageChoice = chooseGoogleMapsKey(buildfire.getContext().apiKeys);
    return pageChoice;
  };

  window.bfGoogleMaps = Object.assign(window.bfGoogleMaps || {}, {
    MAPS_PATHS,
    chooseGoogleMapsKey,
    getGoogleMapsKey,
  });
})(window);
