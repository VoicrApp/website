import feed from '~/public/version.json'

// public/version.json is the app's update feed. The app's release workflow opens a
// pull request that rewrites it for every release, so reading the download link and
// the version from it keeps the buttons and the page text in step with the feed.
export const SOURCE_URL = 'https://github.com/VoicrApp/voicr'

export function useRelease() {
  return {
    version: feed.versionName,
    downloadUrl: feed.downloadURL,
  }
}

// Locale copy writes the version as `{version}`.
export function withVersion(text: string | undefined): string {
  return (text ?? '').replaceAll('{version}', feed.versionName)
}
