/** next/image に許可する GitHub のアイコン画像のホスト (next.config.ts と共有)。 */
export const GITHUB_AVATAR_HOST = "avatars.githubusercontent.com";

/**
 * ユーザー名からアイコン画像の URL を作る。ID を調べる API を呼ばずに済み、
 * 本人がアイコンを変えれば追従する。
 */
export const githubAvatarUrl = (username: string, size: number) =>
  `https://${GITHUB_AVATAR_HOST}/${username}?s=${size}`;
