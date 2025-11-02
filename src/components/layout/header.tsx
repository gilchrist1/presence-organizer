'use client';

import { Search, Plus, Bell, Settings } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/95 backdrop-blur shadow-sm">
      <div className="flex items-center gap-4 px-8 py-4">
        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Rechercher sessions, participants..."
              className="pl-10 bg-gray-50 border-gray-200"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button className="gap-2 shadow-sm">
            <Plus className="w-4 h-4" />
            Créer une session
          </Button>

          <div className="relative">
            <Button variant="ghost" size="icon" className="relative hover:bg-gray-100">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                3
              </span>
            </Button>
          </div>

          <Button variant="ghost" size="icon" className="hover:bg-gray-100">
            <Settings className="w-5 h-5" />
          </Button>

          <Avatar className="border-2 border-gray-200">
            <AvatarFallback className="bg-black text-white font-semibold">
              AD
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}