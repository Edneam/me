import { Github, Linkedin, Globe, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  description: string;
  icon: React.ElementType;
}

const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/chethas-dileep-530722211/',
    description: 'Professional networking and opportunities.',
    icon: Linkedin,
  },
  {
    id: 'github',
    platform: 'GitHub',
    url: 'https://github.com/Dawn-Fighter',
    description: 'My projects, code, and contributions.',
    icon: Github,
  },
  {
    id: 'website',
    platform: 'Personal Site',
    url: '#',
    description: 'You are here! My interactive portfolio.',
    icon: Globe,
  },
];

export const SocialsView = () => {
  return (
    <div className="h-full w-full p-4 md:p-6">
      <div className="mb-4 md:mb-6">
        <h2 className="text-xl font-bold">Connect With Me</h2>
        <p className="text-muted-foreground text-sm">Find me on the web. I'm always open to new connections.</p>
      </div>
      <Card className="bg-black/10 border-white/10">
        <CardContent className="p-0">
          <ul className="divide-y divide-white/10">
            {socialLinks.map((link) => (
              <li key={link.id} className="flex items-center justify-between p-3 md:p-4 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-4">
                  <link.icon className="h-6 w-6 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">{link.platform}</p>
                    <p className="text-xs text-muted-foreground">{link.description}</p>
                  </div>
                </div>
                <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit my ${link.platform} profile`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};