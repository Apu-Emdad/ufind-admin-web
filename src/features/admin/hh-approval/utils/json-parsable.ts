export function isParsableJSON(str: string) {
  try {
    JSON.parse(str);
    return true; // Parsing succeeded, so it's parsable JSON
  } catch (e) {
    return false; // Parsing failed, not valid JSON
  }
}
