// "solar-power" → "Solar Power", "charizard" → "Charizard"
export function formatName(apiName) {
  return apiName
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// 6 → "#0006"
export function formatDexNumber(id) {
  return `#${String(id).padStart(4, '0')}`;
}
