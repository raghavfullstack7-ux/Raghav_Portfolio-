import { Github, Instagram, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function SocialIcons() {
  const links = [
    { label: 'GitHub', href: PROFILE.githubUrl, icon: Github, external: true },
    { label: 'Instagram', href: PROFILE.instagramUrl, icon: Instagram, external: true },
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail, external: false },
  ];

  return (
    <aside
      aria-label="Social profiles"
      className="fixed bottom-8 left-6 z-40 hidden flex-col items-center gap-5 xl:flex"
    >
      {links.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#26222e] bg-[#121016] text-[#a7a0ae] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#5eead4]/70 hover:text-[#5eead4]"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
      <span aria-hidden="true" className="h-16 w-px bg-gradient-to-b from-[#5eead4]/60 to-transparent" />
    </aside>
  );
}
