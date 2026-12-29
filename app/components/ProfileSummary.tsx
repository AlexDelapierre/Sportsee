import { useUser } from "~/context/UserContext";

export function ProfileSummary() {
  const user = useUser();

  return (
    <div className="flex items-center gap-5 lg:gap-[38px]">
      <img
        src={user.profilePicture}
        alt={`Photo de ${user.firstName}`}
        className="h-[90px] w-[80px] shrink-0 rounded-[10px] object-cover lg:h-[117px] lg:w-[104px]"
      />
      <div>
        <h1 className="text-[22px] font-medium">
          {user.firstName} {user.lastName}
        </h1>
        <p className="mt-1 text-sm text-grey">
          Membre depuis le {user.memberSince}
        </p>
      </div>
    </div>
  );
}