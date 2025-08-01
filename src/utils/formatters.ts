/**
 * Converts a 24-hour time string (HH:MM) to a 12-hour format with AM/PM.
 * @param time The time string in "HH:MM" format.
 * @returns The formatted time string (e.g., "02:30 PM") or null if the input is invalid.
 */
export function convertToAMPM(time: string): string | null {
  // Validate 24-hour format (HH:MM)
  const regex = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
  if (!time || !regex.test(time)) {
    return null;
  }

  const date = new Date(`1970-01-01T${time}:00`);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
}