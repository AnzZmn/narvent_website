import type { Metadata } from "next";
import Link from "next/link";

// Status page linked from the Meta data deletion callback
// (app/api/meta/data-deletion/route.ts). Also serves as general
// instructions for anyone who wants their data removed.

export const metadata: Metadata = {
  title: "Data Deletion",
  description: "How to ask Narvent to delete your data, and the status of a deletion request.",
  alternates: { canonical: "/data-deletion" },
};

const MONO = "font-[family-name:var(--font-mono)]";
const GUTTER = "px-5 sm:px-8 lg:px-[clamp(32px,5vw,88px)]";
const EMAIL = "team@narvent.in";

export default async function DataDeletionPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const raw = (await searchParams).code;
  const code = typeof raw === "string" && /^[A-Z0-9]{6,32}$/.test(raw) ? raw : null;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0e0719]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(58%_100%_at_22%_0%,rgba(109,86,255,0.28),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] bg-[length:22px_22px] opacity-[0.03]" />

      <header
        className={`${GUTTER} sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] bg-[#0e0719]/[0.78] py-4 backdrop-blur-[14px] lg:py-5`}
      >
        <Link
          href="/"
          className="text-[21px] font-extrabold leading-none tracking-[-0.03em] text-[#6d56ff] lg:text-2xl"
        >
          Narvent.
        </Link>
        <nav className="flex items-center gap-3.5 text-[12.5px] font-medium lg:gap-7 lg:text-[13.5px]">
          <Link
            href="/PrivacyPolicy"
            className="hidden text-white/[0.62] transition-colors hover:text-white sm:inline"
          >
            Privacy Policy
          </Link>
          <a
            href={`mailto:${EMAIL}`}
            className="flex min-h-11 items-center rounded-lg border border-white/[0.16] px-[11px] text-white transition-colors hover:border-[var(--color-1)]/60 hover:text-[var(--color-1)] lg:px-[15px]"
          >
            {EMAIL}
          </a>
        </nav>
      </header>

      <main
        className={`${GUTTER} relative z-10 mx-auto max-w-[1320px] pb-16 pt-14 lg:pt-[clamp(56px,9vw,116px)]`}
      >
        <div
          className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--color-1)] lg:text-xs`}
        >
          Legal
        </div>
        <h1 className="mt-4 text-[36px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[52px] lg:mt-[18px] lg:text-[clamp(44px,6vw,84px)] lg:leading-none">
          Data Deletion
        </h1>

        {code && (
          <section className="mt-10 max-w-[800px] rounded-[14px] border border-white/10 bg-[linear-gradient(180deg,rgba(109,86,255,0.14),rgba(255,255,255,0.02))] p-6 lg:p-[clamp(26px,3vw,38px)]">
            <div
              className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-1)]`}
            >
              Your request
            </div>
            <div className="mt-5 flex flex-wrap gap-x-14 gap-y-6">
              <div>
                <div className={`${MONO} text-[11px] font-medium tracking-[0.16em] text-[#f2ecff]/[0.38]`}>
                  CONFIRMATION CODE
                </div>
                <div className={`${MONO} mt-1 text-[19px] font-semibold tracking-[0.04em] text-white`}>
                  {code}
                </div>
              </div>
              <div>
                <div className={`${MONO} text-[11px] font-medium tracking-[0.16em] text-[#f2ecff]/[0.38]`}>
                  STATUS
                </div>
                <div className="mt-1 text-[19px] font-semibold tracking-[-0.02em] text-[var(--color-1)]">
                  Completed
                </div>
              </div>
            </div>
            <p className="mt-6 border-t border-white/10 pt-5 text-[15.5px] leading-[1.6] text-[#f2ecff]/[0.62] [text-wrap:pretty] lg:text-base">
              We received your request through Facebook. Narvent does not keep data linked to your
              Facebook account, so there was nothing on our side to erase and no further action is
              needed. Keep this code if you want to contact us about this request.
            </p>
          </section>
        )}

        <div className="mt-10 flex max-w-[760px] flex-col gap-8 text-base leading-[1.65] text-[#f2ecff]/[0.68] [text-wrap:pretty] lg:text-[17px]">
          <section>
            <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white lg:text-[26px]">
              Data linked to Facebook
            </h2>
            <p className="mt-3">
              If you removed a Narvent app from your Facebook account and asked for your data to be
              deleted, Facebook sends us that request automatically and you get a confirmation code.
              Narvent does not keep data linked to your Facebook account, so these requests are
              completed straight away.
            </p>
          </section>

          <section>
            <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white lg:text-[26px]">
              WhatsApp messages and other data
            </h2>
            <p className="mt-3">
              To have your WhatsApp conversations with Narvent, your contact details or any other
              information we hold about you deleted, email{" "}
              <a href={`mailto:${EMAIL}`} className="font-semibold text-[var(--color-1)] hover:underline">
                {EMAIL}
              </a>{" "}
              with the phone number or email address you used with us
              {code ? " and your confirmation code" : ""}. We will confirm by email once your data has
              been deleted, or explain why any of it has to be kept, for example to meet a legal
              obligation.
            </p>
          </section>

          <p>
            Read more in our{" "}
            <Link href="/PrivacyPolicy" className="font-semibold text-[var(--color-1)] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
