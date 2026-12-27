import type { Metadata } from "next";
import { PageHead, Prose } from "@/components/page";
import { formatPhone, site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Privacy">
        <p>What we collect, why, and how to have it removed. Last updated 27 December 2026.</p>
      </PageHead>
      <Prose>
        <h2>What we collect</h2>
        <ul>
          <li>Application: name, date of birth, mobile, email if given, state, city, last exam, course and your note</li>
          <li>For students under 18: a parent&apos;s or guardian&apos;s name and mobile</li>
          <li>Call request: name, mobile, question and preferred time</li>
        </ul>
        <p>Do not send Aadhaar, bank or card numbers through this website. We do not ask for them here.</p>
        <h2>Why we use it</h2>
        <ul>
          <li>To guide the student and process the application</li>
          <li>To contact you in the way you chose</li>
          <li>To show your status when you enter your number and mobile</li>
        </ul>
        <h2>Who sees it</h2>
        <p>
          Our counsellors. We share details with a board, university or counselling authority only to file an application
          you agreed to. We do not sell your details. Our website runs on Cloudflare and our database on Supabase, which
          store data for us.
        </p>
        <h2>Students under 18</h2>
        <p>We accept an application only when a parent or guardian agrees. They can ask us to correct or delete it.</p>
        <h2>How long we keep it</h2>
        <p>While your application is open, and afterwards only as long as we need it for your admission or the law requires.</p>
        <h2>Voice search and the pass planner</h2>
        <p>
          When you search by voice, your own browser or phone turns the sound into text. Some browsers send the sound to
          their maker, such as Google or Apple, to do this. We never receive the sound. Marks typed in the pass planner
          stay on your device unless you send them to us.
        </p>
        <h2>Cookies</h2>
        <p>
          Public pages do not set advertising or tracking cookies. Pages you open are kept on your device so that they
          still open without internet. Clearing your browser data removes them.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete your details, or withdraw your consent. Write to{" "}
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>{" "}
          or call {formatPhone(site.phones[0])}.
        </p>
      </Prose>
    </>
  );
}
