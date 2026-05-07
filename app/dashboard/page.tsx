import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import VideoGenerator from "@/components/VideoGenerator";
import { Video } from "lucide-react";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      {/* Header */}
      <header className="border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-red-500 p-1.5 rounded-md text-white">
                <Video className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg">Faceless Video</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-sm text-gray-500">
                {user?.emailAddresses[0]?.emailAddress}
             </div>
             {/* Add UserButton here in future if needed, or keeping it clean for now */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-1">Faceless Video</h1>
            <p className="text-gray-500">Turn your ideas into engaging short-form videos with AI Images</p>
          </div>

          <VideoGenerator />
          
        </div>
      </main>
    </div>
  );
}
