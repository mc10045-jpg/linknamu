# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 실행

```
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## 수정할 곳

- 이름, 소개, 사진, 링크: `src/data/profile.ts`
- 프로필 사진 파일: `public/`

## 클릭 수 저장

`.env.example`을 `.env.local`로 복사하고 `MONGODB_URI`에 MongoDB Atlas 연결 주소를 넣습니다.
`clicks` 컬렉션에 링크별 횟수가 저장됩니다. 설정하지 않아도 페이지와 링크는 동작합니다.
