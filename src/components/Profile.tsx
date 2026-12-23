import Image from "next/image";
import { profile } from "@/data/profile";

export default function Profile() {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={208}
        height={208}
        priority
        className="h-52 w-52 rounded-full object-cover"
      />
      <h1 className="mt-8 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-3 text-lg text-muted">{profile.bio}</p>
    </header>
  );
}
