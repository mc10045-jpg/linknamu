import Image from "next/image";
import { profile } from "@/data/profile";

export default function Profile() {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 부드러운 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-gradient-to-br from-white/90 to-white/40 p-1.5 shadow-[0_18px_40px_-16px_rgba(80,30,45,0.45)] ring-1 ring-black/5 dark:from-white/25 dark:to-white/5 dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] dark:ring-white/10">
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-[1.625rem] font-bold tracking-tight">
        {profile.name}
      </h1>
      <p className="mt-2 max-w-[18rem] text-[0.9375rem] leading-relaxed text-muted">
        {profile.bio}
      </p>
    </header>
  );
}
