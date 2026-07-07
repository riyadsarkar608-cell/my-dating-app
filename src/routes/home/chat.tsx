import { Send } from 'lucide-react';
import { GlassCard } from '@/components/layout/glass-card';
import { SectionHeader } from '@/components/layout/section-header';
import { mockUsers } from '@/lib/mock/mockUsers';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function ChatTab() {
  const chats = mockUsers.slice(10, 14);

  return (
    <div className="space-y-5 px-4 pb-4 pt-4">
      <SectionHeader eyebrow="Chat" title="Recent conversations" description="Clean, lightweight starters for the next module." />
      <div className="space-y-3">
        {chats.map((profile, index) => (
          <GlassCard key={profile.id} className="flex items-center gap-3 p-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={profile.photos[0]} alt={profile.name} />
              <AvatarFallback>{profile.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate font-semibold text-white">{profile.name}</p>
                <Badge variant={index % 2 === 0 ? 'success' : 'outline'}>{index % 2 === 0 ? 'New' : 'Seen'}</Badge>
              </div>
              <p className="truncate text-sm text-white/58">Tap to continue a conversation preview.</p>
            </div>
            <Button variant="glass" size="icon" aria-label={`Open chat with ${profile.name}`}>
              <Send className="h-4 w-4" />
            </Button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
