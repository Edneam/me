import { Github, Linkedin, Globe, ArrowUpRight, Mail } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface SocialLink {
  id: string;
  platform: string;
  username: string;
  url: string;
  description: string;
  icon: React.ElementType;
}

const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    username: 'chethas-dileep',
    url: 'https://www.linkedin.com/in/chethas-dileep-530722211/',
    description: 'Connect with me for professional networking and opportunities.',
    icon: Linkedin,
  },
  {
    id: 'github',
    platform: 'GitHub',
    username: 'Dawn-Fighter',
    url: 'https://github.com/Dawn-Fighter',
    description: 'Explore my projects, code, and contributions on GitHub.',
    icon: Github,
  },
  {
    id: 'website',
    platform: 'Personal Site',
    username: 'edneam.site',
    url: '#',
    description: 'You are here! This is my interactive portfolio website.',
    icon: Globe,
  },
  {
    id: 'email',
    platform: 'Email',
    username: 'chethasdileepz@gmail.com',
    url: 'mailto:chethasdileepz@gmail.com',
    description: 'Reach out to me directly via email for any inquiries.',
    icon: Mail,
  },
];

export const SocialsView = () => {
  return (
    <div className="h-full w-full overflow-y-auto p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Connect With Me</h2>
        <p className="text-muted-foreground">Find me on the web. I'm always open to new connections and collaborations.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {socialLinks.map((link) => (
          <Card key={link.id} className="flex flex-col justify-between bg-black/10 border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-4">
                <link.icon className="h-8 w-8 text-muted-foreground" />
                <div>
                  <CardTitle>{link.platform}</CardTitle>
                  <CardDescription className="text-xs">{link.id === 'email' ? link.username : `@${link.username}`}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{link.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
              <Button asChild className="w-full bg-white/10 hover:bg-white/20 text-foreground">
                <a href={link.url} target={link.id === 'email' ? '_self' : '_blank'} rel="noopener noreferrer">
                  {link.id === 'email' ? 'Send Email' : 'Visit Profile'} <ArrowUpRight className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};