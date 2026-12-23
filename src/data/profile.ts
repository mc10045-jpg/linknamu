// 내 정보와 링크는 이 파일만 고치면 됩니다.
// TODO: 지금은 모두 보여주기용 더미 값입니다. 나중에 실제 내용으로 바꾸세요.

export type LinkItem = {
  /** 클릭 수를 저장할 때 쓰는 고유 이름. 한 번 정하면 바꾸지 않는 것이 좋습니다. */
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
