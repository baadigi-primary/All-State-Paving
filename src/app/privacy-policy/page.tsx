import type { Metadata } from "next";

// Lists only tools this site really uses. Adding a form, tracker or embed? Add it here too.
export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | All State Paving" },
  description: "What the All State Paving website collects, how we use it, who helps us run the site, and how to turn off tracking or delete your information.",
  alternates: { canonical: "/privacy-policy" },
};

const heading = { fontSize: "1.35rem", fontWeight: 700, lineHeight: 1.3, margin: "32px 0 0" };
const text = { fontSize: "1.0625rem", lineHeight: 1.7, margin: "12px 0 0" };
const link = { color: "inherit", textDecoration: "underline" };

export default function PrivacyPolicyPage() {
  return (
    <article style={{ maxWidth: 760, margin: "0 auto", padding: "56px 20px 80px" }}>
      <h1 style={{ fontSize: "clamp(1.9rem, 5vw, 2.6rem)", fontWeight: 700, lineHeight: 1.2, margin: 0 }}>Privacy Policy</h1>
      <p style={text}>Last updated December 28, 2026. This policy covers the All State Paving website.</p>
      <h2 style={heading}>What we collect</h2>
      <p style={text}>When you fill out a form, we get what you type, such as your name, phone number, email and project details. We also collect basic visit data, like the pages you view and your device type.</p>
      <h2 style={heading}>How we use it</h2>
      <p style={text}>To answer you, give you a quote, do the work, and improve this website. We do not sell your contact information.</p>
      <h2 style={heading}>Who helps us</h2>
      <p style={text}>We share information only with the companies that help run this website:</p>
      <ul style={{ ...text, listStyle: "disc", paddingLeft: 24 }}>
        <li style={{ marginTop: 6 }}>BaaDigi: runs our website, and delivers and stores form messages</li>
        <li style={{ marginTop: 6 }}>Supabase: database storage</li>
        <li style={{ marginTop: 6 }}>Vercel: website hosting</li>
        <li style={{ marginTop: 6 }}>Resend: sends form messages by email</li>
        <li style={{ marginTop: 6 }}>Cloudflare Turnstile: spam check on our forms</li>
        <li style={{ marginTop: 6 }}>Google Analytics: visit counts</li>
        <li style={{ marginTop: 6 }}>Google Maps: the map on our site</li>
      </ul>
      <h2 style={heading}>Your choices</h2>
      <p style={text}>Click &ldquo;Your Privacy Choices&rdquo; at the bottom of any page to turn off tracking. We also honor Global Privacy Control, a browser setting that tells websites not to track you.</p>
      <p style={text}>To see, fix or delete your information, call <a style={link} href="tel:+18005689954">1-800-568-9954</a> or email <a style={link} href="mailto:Allstatepavenow@gmail.com">Allstatepavenow@gmail.com</a>.</p>
    </article>
  );
}
