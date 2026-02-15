import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-black">
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-zinc-900 dark:text-white">
            AI Mock Interview
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
            Practice your interview skills with our AI-powered mock interviews. Get real-time feedback and improve your performance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignedOut>
              <Link href="/sign-in">
                <Button className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white">
                  Get Started
                </Button>
              </Link>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <Button className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white">
                  Go to Dashboard
                </Button>
              </Link>
            </SignedIn>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-8 text-zinc-900 dark:text-white">
              Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">AI-Powered</h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Real interview questions analyzed by AI
                </p>
              </div>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Instant Feedback</h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Get immediate insights on your performance
                </p>
              </div>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Progress Tracking</h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Monitor your improvement over time
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
