// 내 정보와 링크는 이 파일만 고치면 됩니다.
// TODO: 지금은 모두 보여주기용 더미 값입니다. 나중에 실제 내용으로 바꾸세요.

export type LinkItem = {
  /** 클릭 수를 저장할 때 쓰는 고유 이름. 한 번 정하면 바꾸지 않는 것이 좋습니다. */
  id: string;
  title: string;
  /** 카드 제목 앞에 크게 보여줄 이모지 (선택) */
  emoji?: string;
  url: string;
};

export const profile = {
  name: "김개발",
  bio: "풀스택 개발자 : 요즘에는 AI개발에 관심이 많아요",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "tesla", emoji: "🚗", title: "테슬라", url: "https://www.tesla.com" },
  { id: "evenrealities", emoji: "👓", title: "이븐리얼리티스", url: "https://www.evenrealities.com" },
  { id: "google", emoji: "🔍", title: "구글", url: "https://www.google.co.kr" },
];
