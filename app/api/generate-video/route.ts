import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt, duration, videoType, aspectRatio, quality } = body;

        // Simulate processing delay (2 seconds)
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Mock response with a sample video
        // Using a reliable sample video from Google's CDN
        const mockVideoUrl = "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";

        console.log("Mock generation request received:", {
            prompt,
            duration,
            videoType,
            aspectRatio,
            quality,
        });

        return NextResponse.json({
            success: true,
            data: {
                videoUrl: mockVideoUrl,
                message: "Video generated successfully (MOCK)",
            },
        });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: "Failed to generate video" },
            { status: 500 }
        );
    }
}
