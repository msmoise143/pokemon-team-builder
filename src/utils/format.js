// "solar-power" → "Solar Power", "charizard" → "Charizard"
export function formatName(apiName) {
  return apiName
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// 1025 → "1,025"
const numberFormat = new Intl.NumberFormat('en');
export function formatNumber(value) {
  return numberFormat.format(value);
}

// 1.7 → "1.7 m", 2 → "2.0 m" (always one decimal, as in the design)
export function formatHeight(metres) {
  return `${metres.toFixed(1)} m`;
}

// 90.5 → "90.5 kg"
export function formatWeight(kilograms) {
  return `${kilograms.toFixed(1)} kg`;
}

// 6 → "#0006"
export function formatDexNumber(id) {
  return `#${String(id).padStart(4, '0')}`;
}

// A team member's name: "Blaze (Charizard)" with a nickname, or just "Charizard".
export function formatMemberName({ nickname, displayName }) {
  return nickname ? `${nickname} (${displayName})` : displayName;
}
