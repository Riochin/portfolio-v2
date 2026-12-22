import Image from "next/image";
import type { TeamMember } from "@/data/types";
import { githubAvatarUrl } from "@/lib/github-avatar";

const AVATAR_SIZE = 24;

/** 一緒に作った人の一覧。GitHub がある人はアイコン付きでプロフィールへ送る。 */
export function TeamMembers({ members }: { members: readonly TeamMember[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
      {members.map((member) =>
        "github" in member ? (
          <li key={member.github}>
            <a
              href={`https://github.com/${member.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group/member inline-flex items-center gap-2"
            >
              {/* 隣にユーザー名があるので、読み上げでは画像を飛ばす。 */}
              <Image
                src={githubAvatarUrl(member.github, AVATAR_SIZE * 4)}
                alt=""
                width={AVATAR_SIZE}
                height={AVATAR_SIZE}
                className="rounded-full"
              />
              {/* 下線は名前だけに引く。a に付けるとアイコンとの隙間まで伸びる。 */}
              <span className="underline decoration-muted-foreground/50 underline-offset-4 transition-colors group-hover/member:text-accent group-hover/member:decoration-accent">
                {member.github}
              </span>
            </a>
          </li>
        ) : (
          <li key={member.name}>{member.name}</li>
        ),
      )}
    </ul>
  );
}
