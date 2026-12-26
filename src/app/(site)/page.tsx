import type { Metadata } from "next";
import Link from "next/link";
import { BoardTable } from "@/components/board-table";
import { External } from "@/components/page";
import { RouteMap } from "@/components/route-map";
import { TrackForm } from "@/components/track-form";
import { checks, redFlags } from "@/data/verify";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="wrap pt-10 md:pt-14">
        <h1 className="max-w-[19ch] text-3xl">See every recognised route from Class 10 to MBA</h1>
        <p className="mt-4 mb-9 max-w-[60ch] text-lg text-ink-soft">
          Tell us the last exam you gave. We show the routes open to you, help you apply, and give you a number to check
          your status.
        </p>
        <RouteMap />
      </section>

      <section className="mt-24 bg-platform py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <h2 className="text-2xl">Check your status like a PNR</h2>
            <p className="mt-4 max-w-prose">
              Every application gets a number. Enter it with your mobile number to see each step and its date, without
              calling anyone.
            </p>
          </div>
          <TrackForm />
        </div>
      </section>

      <section className="wrap pt-20">
        <h2 className="max-w-[24ch] text-2xl">Did not clear 10th or 12th? Two boards let you finish</h2>
        <p className="mt-4 mb-8 max-w-prose">
          NIOS and BOSSE are both on the October 2026 member list of COBSE, the council of Indian school boards. They
          differ in age, dates, fees and how many passed subjects you keep.
        </p>
        <BoardTable rows={5} />
        <p className="mt-6">
          <Link href="/nios-vs-bosse" className="btn-quiet">
            Compare fees and dates
          </Link>
        </p>
      </section>

      <section className="wrap grid gap-x-16 gap-y-14 pt-24 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">Check everything we tell you</h2>
          <p className="mt-4 max-w-prose">
            Do not take our word for it. These are the official places to check a board, college or seat.
          </p>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {checks.map((c) => (
              <li key={c.url} className="grid gap-x-6 py-3 sm:grid-cols-[1fr_13rem]">
                <span>{c.question}</span>
                <External href={c.url}>{c.where}</External>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/verify" className="btn-quiet">
              See how to check each one
            </Link>
          </p>
        </div>
        <div>
          <h2 className="text-2xl">Walk away if anyone offers this</h2>
          <p className="mt-4 max-w-prose">We refuse these requests, and you should refuse these offers.</p>
          <ul className="mt-6 space-y-3">
            {redFlags.map((flag) => (
              <li key={flag} className="flex gap-3">
                <svg viewBox="0 0 20 20" className="mt-1 size-5 shrink-0" aria-hidden="true">
                  <circle cx="10" cy="10" r="8" fill="none" stroke="#b3161f" strokeWidth="2.5" />
                  <path d="M4.5 4.5l11 11" stroke="#b3161f" strokeWidth="2.5" />
                </svg>
                {flag}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pt-24">
        <h2 className="text-2xl">Two fees, never mixed</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="border-t-[6px] border-stamp pt-4">
            <h3 className="text-lg">Board, university or counselling fee</h3>
            <p className="mt-2 max-w-prose">
              You pay this straight to the board, university or authority, and get its receipt. It never passes through
              us.
            </p>
          </div>
          <div className="border-t-[6px] border-stamp pt-4">
            <h3 className="text-lg">Our service fee</h3>
            <p className="mt-2 max-w-prose">
              We give you this figure and the refund terms in writing before you decide. Sending an application is free.
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/apply" className="btn">
            Start application
          </Link>
          <Link href="/contact" className="btn-quiet">
            Request a call
          </Link>
        </div>
      </section>
    </>
  );
}
