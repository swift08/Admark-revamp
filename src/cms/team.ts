/**
 * Who may change the CMS.
 * Firebase security rules are the real lock. This list only decides whether
 * the editor opens after Google sign-in. Keep it identical to isTeamMember()
 * in firestore.rules.
 */
const CMS_TEAM_EMAILS = [
  "tejasvijois@gmail.com",
  "malipatilharshith@gmail.com",
  "revanthkumars64@gmail.com",
  "admarkkagency@gmail.com",
] as const;

const CMS_TEAM_DOMAIN = "admarkdigitals.com";

export function isCmsTeamEmail(email: string | null | undefined) {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if ((CMS_TEAM_EMAILS as readonly string[]).includes(normalized)) return true;
  const at = normalized.lastIndexOf("@");
  return at > 0 && normalized.slice(at + 1) === CMS_TEAM_DOMAIN;
}
