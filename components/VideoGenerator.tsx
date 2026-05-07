"use client";

import React, { useState } from "react";
import { 
  Sparkles, 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Smartphone, 
  Monitor, 
  Square, 
  Zap, 
  Gauge, 
  Star, 
  Crown,
  Loader2
} from "lucide-react";

type VideoType = "moving-images" | "ai-video";
type AspectRatio = "9:16" | "16:9" | "1:1";
type Quality = "basic" | "good" | "premium" | "max";

export default function VideoGenerator() {
  const [activeTab, setActiveTab] = useState<"idea" | "script">("idea");
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState(30);
  const [videoType, setVideoType] = useState<VideoType>("moving-images");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [quality, setQuality] = useState<Quality>("good");
  
  const [loading, setLoading] = useState(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setGeneratedVideoUrl(null);
    try {
      const response = await fetch("/api/generate-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          activeTab,
          prompt,
          duration,
          videoType,
          aspectRatio,
          quality,
        }),
      });
      
      const data = await response.json();
      if (data.success) {
        setGeneratedVideoUrl(data.data.videoUrl);
      } else {
        alert("Failed to generate video");
      }
    } catch (error) {
      console.error("Error generating video:", error);
      alert("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        {/* Tabs */}
        <div className="flex mb-6 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg w-max">
          <button
            onClick={() => setActiveTab("idea")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === "idea"
                ? "bg-white dark:bg-gray-600 text-red-500 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Idea to Video
          </button>
          <button
            onClick={() => setActiveTab("script")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === "script"
                ? "bg-white dark:bg-gray-600 text-red-500 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }`}
          >
            <FileText className="w-4 h-4" />
            Script to Video
          </button>
        </div>

        {/* Input Area */}
        <div className="mb-8">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                activeTab === "idea"
                  ? "e.g., a scary story about a haunted lighthouse where ships disappear..."
                  : "Paste your full script here..."
              }
              className="w-full h-32 p-4 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none resize-none"
            />
            {activeTab === "idea" && (
              <button className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-full transition-colors">
                <Sparkles className="w-3 h-3" />
                IDEA FINDER
              </button>
            )}
          </div>
        </div>

        {/* Configuration Controls */}
        <div className="space-y-8">
          
          {/* Duration Slider */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Target Duration</label>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{duration}s</span>
            </div>
            <input
              type="range"
              min="15"
              max="60"
              step="15"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>15s</span>
              <span>30s</span>
              <span>45s</span>
              <span>60s</span>
            </div>
          </div>

          {/* Video Type */}
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 block">Video Type</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                onClick={() => setVideoType("moving-images")}
                className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all ${
                  videoType === "moving-images"
                    ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-red-200"
                }`}
              >
                <div className="p-2 rounded-full bg-red-100 text-red-500 mb-1">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Moving Images</h3>
                <p className="text-xs text-center text-gray-500">AI Images with smooth pan & zoom transitions</p>
              </div>

              <div
                onClick={() => setVideoType("ai-video")}
                className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all ${
                  videoType === "ai-video"
                    ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-red-200"
                }`}
              >
                 <div className="p-2 rounded-full bg-gray-100 text-gray-500 mb-1">
                  <Video className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">AI Video</h3>
                <p className="text-xs text-center text-gray-500">Full motion video for each scene</p>
              </div>
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 block">Platform / Aspect Ratio</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {[
                 { id: "9:16", label: "Vertical (9:16)", sub: "Reels, TikTok, Shorts", icon: Smartphone },
                 { id: "16:9", label: "Landscape (16:9)", sub: "YouTube, Twitter/X, LinkedIn", icon: Monitor },
                 { id: "1:1", label: "Square (1:1)", sub: "Instagram, Facebook", icon: Square },
               ].map((ratio) => (
                  <div
                    key={ratio.id}
                    onClick={() => setAspectRatio(ratio.id as AspectRatio)}
                    className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all ${
                      aspectRatio === ratio.id
                        ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-red-200"
                    }`}
                  >
                     <div className={`p-2 rounded-full mb-1 ${aspectRatio === ratio.id ? "text-red-500" : "text-gray-400"}`}>
                      <ratio.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">{ratio.label}</h3>
                    <p className="text-xs text-center text-gray-500">{ratio.sub}</p>
                  </div>
               ))}
            </div>
          </div>

           {/* Image Quality */}
           <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 block">Image Quality</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { id: "basic", label: "Basic", sub: "Fast drafts", icon: Zap },
                { id: "good", label: "Good", sub: "Balanced", icon: Gauge },
                { id: "premium", label: "Premium", sub: "High quality", icon: Star },
                { id: "max", label: "Max", sub: "Best quality", icon: Crown },
              ].map((q) => (
                 <div
                    key={q.id}
                    onClick={() => setQuality(q.id as Quality)}
                    className={`cursor-pointer border-2 rounded-xl p-3 flex flex-col items-center justify-center gap-1 transition-all ${
                      quality === q.id
                        ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-red-200"
                    }`}
                  >
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">{q.label}</h3>
                    <p className="text-xs text-center text-gray-500">{q.sub}</p>
                  </div>
              ))}
            </div>
          </div>

        </div>

        {/* Generate Button */}
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <div className="text-sm text-gray-500">
             Est. <span className="font-bold text-gray-900 dark:text-white">0 credits</span>
          </div>
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className={`flex items-center gap-2 bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-red-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                ✨ Generate Video
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Generated Video Output */}
      {generatedVideoUrl && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 scroll-mt-24" id="video-output">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Video className="w-5 h-5 text-red-500" />
            Generated Result
          </h2>
          <div className="aspect-video w-full bg-black rounded-lg overflow-hidden">
            <video 
              src={generatedVideoUrl} 
              controls 
              className="w-full h-full object-contain"
              autoPlay
            />
          </div>
        </div>
      )}
    </div>
  );
}
