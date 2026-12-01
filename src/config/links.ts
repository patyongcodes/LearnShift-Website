/**
 * Every outbound link on the site lives here.
 * TODO: replace each placeholder marked TODO before launch.
 */
export const links = {
  /**
   * TODO: host LearnShift-release.apk (46 MB, repo root) somewhere public,
   * such as a GitHub Release asset, and paste the direct download URL here.
   * The APK is deliberately not copied into the site.
   */
  androidApk: 'https://example.com/TODO/LearnShift-release.apk',
  /** Shown on the Download page as "coming soon" until Apple approves Family Controls. */
  iosAppStore: null as string | null,
  /** Standalone teacher app deployed via `npm run export:teacher` (docs/teacher-app-store.md). */
  teacherWebApp: 'https://learnshift--teacher.expo.app',
  /** TODO: real contact inbox. */
  contactEmail: 'hello@example.com',
} as const;

/** True while a URL is still a placeholder, so the UI can label it honestly. */
export function isPlaceholder(url: string | null): boolean {
  return !url || url.includes('example.com') || url.includes('/TODO/');
}
