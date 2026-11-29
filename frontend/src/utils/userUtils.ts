/**
 * Utility functions for user formatting and profile attributes
 */

export function getCleanUsername(email?: string, profileDisplayName?: string): string {
  if (profileDisplayName && profileDisplayName.trim()) {
    return profileDisplayName.trim();
  }
  const savedProfile = localStorage.getItem("fitforge_user_profile");
  if (savedProfile) {
    try {
      const parsed = JSON.parse(savedProfile);
      if (parsed.displayName && parsed.displayName.trim()) {
        return parsed.displayName.trim();
      }
    } catch (e) {}
  }
  if (!email) return "Athlete";
  const localPart = email.split("@")[0] || "Athlete";
  // Strip leading digits (e.g. 05shashankkr -> shashankkr) and replace dots/dashes
  const clean = localPart.replace(/^\d+/, "").replace(/\d+$/, "").replace(/[._-]+/g, " ").trim();
  if (clean.length > 0) {
    return clean
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
  return "Athlete";
}
