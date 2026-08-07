import Logo from "./Logo";
import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4 shadow-sm dark:bg-slate-900">
      {/* Left */}
      <Logo />

      {/* Center */}
      <div className="relative w-[400px]">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

        <Input
          placeholder="Search modules..."
          className="pl-10"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        <Bell className="h-6 w-6 cursor-pointer text-gray-600 hover:text-blue-600" />

        <Avatar>
          <AvatarFallback>GK</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}