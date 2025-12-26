export function getYouTubeId(url: string): string | null {
    try {
        const u = new URL(url)

        // youtu.be/VIDEO_ID
        if (u.hostname === "youtu.be") {
            return u.pathname.slice(1)
        }

        // youtube.com/watch?v=VIDEO_ID
        if (u.searchParams.has("v")) {
            return u.searchParams.get("v")
        }

        // youtube.com/embed/VIDEO_ID
        if (u.pathname.startsWith("/embed/")) {
            return u.pathname.split("/embed/")[1]
        }

        return null
    } catch {
        return null
    }
}
