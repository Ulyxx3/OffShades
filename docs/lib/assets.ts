export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
export const RELEASE_VERSION = '0.2.1'
export const RELEASE_DOWNLOAD_URL =
  'https://github.com/Ulyxx3/OffShades/releases/download/0.2.1/OffShades_0.2.1.zip'
export const GITHUB_REPO_URL = 'https://github.com/Ulyxx3/OffShades'
export const GITHUB_LICENSE_URL = 'https://github.com/Ulyxx3/OffShades/blob/main/LICENSE'

export function assetPath(path: string): string {
  if (!path.startsWith('/')) return `${BASE_PATH}/${path}`
  return `${BASE_PATH}${path}`
}
