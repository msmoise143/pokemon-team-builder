import { MAX_TEAM_SIZE } from '../context/teamReducer.js';
import { isType } from '../data/types.js';
import { STATS } from './stats.js';

// Rules and messages from plan.md §5. Each validator returns the error message to show,
// or '' when the value is fine, so a form can use the result directly as helper text.

// Letters (accented ones too), numbers, spaces, hyphens and apostrophes. Phone keyboards
// usually type a curly apostrophe (’), so it's allowed as well as the straight one (').
const NAME_PATTERN = /^[\p{L}\p{N} '’-]*$/u;
const CHARACTERS_MESSAGE = "Only letters, numbers, spaces, - and ' are allowed.";

export const TEAM_NAME_MIN = 3;
export const TEAM_NAME_MAX = 24;
export const NICKNAME_MAX = 12;

export function validateTeamName(value) {
  const name = value.trim();
  if (name === '') return 'Give your team a name.';
  if (name.length < TEAM_NAME_MIN || name.length > TEAM_NAME_MAX) return 'Use 3–24 characters.';
  if (!NAME_PATTERN.test(name)) return CHARACTERS_MESSAGE;
  return '';
}

// Nicknames are optional: an empty one means "use the species name".
export function validateNickname(value) {
  const nickname = value.trim();
  if (nickname.length > NICKNAME_MAX) return 'Nicknames can be at most 12 characters.';
  if (!NAME_PATTERN.test(nickname)) return CHARACTERS_MESSAGE;
  return '';
}

// ---- Data read back from localStorage --------------------------------------------
// Someone may have edited it by hand, or an older version of the app may have saved
// something different, so it's checked before use (plan.md §5, "Saved team").

const isPlainObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

function isValidMember(member) {
  return (
    isPlainObject(member) &&
    Number.isInteger(member.id) &&
    member.id > 0 &&
    typeof member.name === 'string' &&
    typeof member.displayName === 'string' &&
    typeof member.nickname === 'string' &&
    (typeof member.sprite === 'string' || member.sprite === null) &&
    Array.isArray(member.types) &&
    member.types.length >= 1 &&
    member.types.length <= 2 &&
    member.types.every(isType) && // one of the 18 types (the team summary looks them up in the type chart)
    isPlainObject(member.stats) &&
    STATS.every(({ key }) => Number.isFinite(member.stats[key]))
  );
}

// A team must be { name: string, members: [...] } with at most 6 valid members
// and no Pokémon twice: the same rules the reducer enforces.
export function isValidTeam(value) {
  if (!isPlainObject(value) || typeof value.name !== 'string' || !Array.isArray(value.members)) {
    return false;
  }
  const ids = value.members.map((member) => member?.id);
  return (
    value.members.length <= MAX_TEAM_SIZE &&
    value.members.every(isValidMember) &&
    new Set(ids).size === ids.length
  );
}
