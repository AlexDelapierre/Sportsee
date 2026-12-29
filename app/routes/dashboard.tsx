import { ProfileSummary } from "~/components/ProfileSummary";
import { useUser } from "~/context/UserContext";
import { DistanceChart } from "~/components/charts/DistanceChart";
import { HeartRateChart } from "~/components/charts/HeartRateChart";
import { ThisWeek } from "~/components/ThisWeek";

export default function Dashboard() {
  const user = useUser();

  return (
    <div className="mx-auto flex max-w-[1052px] flex-col gap-14 lg:gap-[120px]">
      <section className="flex flex-col gap-6 rounded-[20px] bg-white p-5 shadow-card lg:flex-row lg:items-center lg:justify-between lg:px-[50px] lg:py-[30px]">
        <ProfileSummary />

        <div className="flex flex-col gap-[18px] lg:flex-row lg:items-center">
          <p className="text-sm text-grey">Distance totale parcourue</p>
          <div className="flex h-[90px] items-center justify-center gap-[22px] rounded-[10px] bg-primary lg:w-[183px]">
            <img src="/icon-achievement.svg" alt="" />
            <p className="text-[22px] font-medium text-white">
              {user.totalDistance} km
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-[22px] font-medium">Vos dernières performances</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[445px_1fr]">
          <DistanceChart />
          <HeartRateChart />
        </div>
      </section>

      <ThisWeek />
    </div>
  );
}
