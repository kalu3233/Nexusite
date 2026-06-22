import { Gamepad2, Github, Twitter, Twitch, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Gamepad2 className="w-6 h-6 text-emerald-400" />
              <span className="text-lg font-bold text-white">
                Nexus<span className="text-emerald-400">Gaming</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              The ultimate gaming community for competitive players, casual gamers, and everyone in between.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Home</a>
              </li>
              <li>
                <a href="/gallery" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Gallery</a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-400/10 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-400/10 transition-all">
                <Twitch className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-400/10 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-400/10 transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} NexusGaming. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
