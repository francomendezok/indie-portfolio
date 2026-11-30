import type { Metadata } from "next";
import { Doc } from "../Doc";

export const metadata: Metadata = { title: "Marketio · Terms of Service" };

export default function MarketioTerms() {
    return (
        <Doc title="Marketio Terms of Service" updated="November 30, 2026">
            <p>
                Marketio is a private tool operated by Franco Mendez for publishing videos and photo posts on his own accounts on
                YouTube, TikTok, Instagram, Facebook and Threads. It is not offered to the public.
            </p>
            <h2>YouTube</h2>
            <p>
                Marketio uses the YouTube API Services. By using Marketio you agree to be bound by the{" "}
                <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a> and acknowledge the{" "}
                <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. How Marketio handles data is described in
                its <a href="/marketio/privacy">Privacy Policy</a>.
            </p>
            <h2>TikTok, Instagram, Facebook and Threads</h2>
            <p>
                Posts made through Marketio are subject to the{" "}
                <a href="https://www.tiktok.com/legal/terms-of-service">TikTok Terms of Service</a>, TikTok&apos;s{" "}
                <a href="https://www.tiktok.com/community-guidelines">Community Guidelines</a> and{" "}
                <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en">Music Usage Confirmation</a>, and
                to <a href="https://www.facebook.com/terms">Meta&apos;s Terms</a>, Instagram&apos;s{" "}
                <a href="https://help.instagram.com/581066165581870">Terms of Use</a> and the{" "}
                <a href="https://help.instagram.com/769983657850450">Threads Terms of Use</a>.
            </p>
            <h2>Use</h2>
            <p>
                Marketio may only be used to upload, schedule and publish posts on accounts the user owns, with content the user
                has the rights to publish. Access can be revoked at any time from each platform&apos;s settings, as described in
                the <a href="/marketio/privacy">Privacy Policy</a>.
            </p>
            <h2>No warranty</h2>
            <p>Marketio is provided as is, without warranties of any kind.</p>
            <h2>Contact</h2>
            <p>Franco Mendez · francomendezok@gmail.com</p>
        </Doc>
    );
}
