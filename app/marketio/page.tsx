import type { Metadata } from "next";
import { Doc } from "./Doc";

export const metadata: Metadata = { title: "Marketio", description: "Internal publishing tool of Franco Mendez." };

export default function MarketioPage() {
    return (
        <Doc title="Marketio" updated="November 30, 2026">
            <p>
                Marketio is a private, internal tool used by Franco Mendez to prepare, schedule and publish short videos and
                photo posts on his own accounts and the accounts of his own businesses: <strong>Sapiens</strong> (health and
                science content), <strong>Franco Mendez</strong> (his personal brand) and <strong>AMA Hogar</strong> (his home
                goods store), on YouTube, TikTok, Instagram, Facebook and Threads. It is not offered to the public and has no
                other users.
            </p>
            <h2>What it does with YouTube</h2>
            <ul>
                <li>Uploads a finished short video from the owner&apos;s computer to his own channel.</li>
                <li>Sets the title, description and custom thumbnail he wrote for it.</li>
                <li>Schedules the video to go public at the date and time he chooses.</li>
                <li>Reads his channel&apos;s name and id, and the list of his own uploads, to avoid uploading the same video twice.</li>
            </ul>
            <p>
                Marketio uses the YouTube API Services. By using it you agree to be bound by the{" "}
                <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>.
            </p>
            <h2>What it does with TikTok</h2>
            <ul>
                <li>Signs in with Login Kit, so the owner authorizes each of his own TikTok accounts.</li>
                <li>Reads the account&apos;s display name, avatar and public counts, to show which account a post goes to.</li>
                <li>
                    Publishes, through the Content Posting API, a video or photo post the owner prepared, with the caption and
                    privacy setting he chooses, at the time he scheduled it; or sends it to his TikTok inbox as a draft to
                    finish in the app.
                </li>
                <li>Reads the list of his own videos, to confirm a post went out.</li>
            </ul>
            <h2>What it does with Instagram, Facebook and Threads</h2>
            <ul>
                <li>Publishes the owner&apos;s scheduled posts on his own Instagram accounts, Facebook Pages and Threads profiles.</li>
                <li>Reads the name and picture of those accounts, and the follower count of his personal accounts.</li>
            </ul>
            <p>
                See our <a href="/marketio/privacy">Privacy Policy</a> and <a href="/marketio/terms">Terms of Service</a>.
            </p>
            <p>Contact: francomendezok@gmail.com</p>
        </Doc>
    );
}
