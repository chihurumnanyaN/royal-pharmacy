import Link from "next/link";

export function WellnessBand() {
  return (
    <div id="refill" className="bg-red px-8 py-16">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-[32px] font-normal leading-[1.2] text-white">
            Ready to make the switch?
          </h2>
          <p className="mt-2.5 max-w-[440px] text-[15px] font-light text-white/75">
            Transferring your prescriptions to Royal Pharmacy takes less than 5 minutes. We handle everything — you just feel better.
          </p>
        </div>
        <Link
          href="/refill"
          className="shrink-0 rounded-[6px] bg-white px-6 py-3 text-[15px] font-semibold text-red transition-colors hover:bg-white/90"
        >
          Transfer My Prescriptions →
        </Link>
      </div>
    </div>
  );
}
