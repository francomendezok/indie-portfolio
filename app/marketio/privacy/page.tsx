import type { Metadata } from "next";
import { Doc } from "../Doc";

export const metadata: Metadata = { title: "Marketio · Privacy Policy" };

export default function MarketioPrivacy() {
    return (
        <Doc title="Marketio Privacy Policy" updated="November 30, 2026">
            <p>
                Marketio is an internal tool operated by Franco Mendez (Argentina) to publish videos and photo posts on his own
                accounts on YouTube, TikTok, Instagram, Facebook and Threads. Its only user is the owner of those accounts.
            </p>
            <p>
                Marketio uses the <strong>YouTube API Services</strong>, and its use of information received from Google APIs
                adheres to the{" "}
                <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>.
                Google&apos;s handling of data is described in the{" "}
                <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. Marketio also uses TikTok&apos;s Login Kit
                and Content Posting API (see the <a href="https://www.tiktok.com/legal/privacy-policy">TikTok Privacy Policy</a>)
                and Meta&apos;s Instagram, Facebook and Threads APIs (see the{" "}
                <a href="https://www.facebook.com/privacy/policy">Meta Privacy Policy</a>).
            </p>
            <h2>Information we access</h2>
            <ul>
                <li>The authorized account&apos;s id, name and picture, to know which account a post goes to.</li>
                <li>
                    On TikTok, the account&apos;s public profile and counts (followers, likes, videos) and the list of its own
                    videos, to show the account and confirm a post went out.
                </li>
                <li>On YouTube, the list of videos the channel has uploaded, to avoid duplicate uploads and to show scheduled videos.</li>
                <li>The follower count of the owner&apos;s personal accounts.</li>
                <li>OAuth access and refresh tokens issued by Google, TikTok and Meta.</li>
            </ul>
            <p>Marketio does not access viewers&apos; data, comments, followers&apos; data or any other user&apos;s account.</p>
            <h2>How we use it</h2>
            <p>
                Only to upload, describe, add a thumbnail to, schedule and publish the owner&apos;s own posts on the owner&apos;s own
                accounts, at his request. The data is not sold, shared with third parties, used for advertising, or combined with
                other data.
            </p>
            <h2>Storage and security</h2>
            <p>
                Tokens are stored in private databases on a server controlled by the owner, reachable only over HTTPS and by the
                owner. Account ids and the ids of published posts are kept there and in local files on the owner&apos;s
                computer. Nothing is stored on any device of anyone else.
            </p>
            <h2>Retention and deletion</h2>
            <p>
                Data is kept while the account stays connected. Disconnecting an account in Marketio deletes its stored tokens and
                data within 7 days. You can also revoke Marketio&apos;s access at any time from{" "}
                <a href="https://myaccount.google.com/connections">Google security settings</a>, TikTok&apos;s Settings and
                privacy → Security and permissions → Apps and services, or Meta&apos;s{" "}
                <a href="https://www.facebook.com/settings?tab=business_tools">Business integrations</a>, after which Marketio
                deletes the stored data within 7 days.
            </p>
            <h2>Cookies</h2>
            <p>Marketio does not place or read cookies or similar technologies on any device other than the owner&apos;s.</p>
            <h2>Contact</h2>
            <p>Franco Mendez · francomendezok@gmail.com</p>
        </Doc>
    );
}
