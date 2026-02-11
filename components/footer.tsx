import Link from 'next/link'
import { BookOpen, Github, Twitter, Mail, Heart } from 'lucide-react'
import { GOOGLE_FORM_URL } from '@/lib/constants'

const footerLinks = {
  resources: [
    { label: 'Browse All', href: '/browse' },
    { label: 'Question Papers', href: '/browse?type=Question' },
    { label: 'Notes', href: '/browse?type=Notes' },
  ],
  tools: [
    { label: 'Photo Resizer', href: '/tools/photo-resizer' },
    { label: 'CGPA Calculator', href: '/tools/cgpa-calculator' },
  ],
  community: [
    { label: 'Leaderboard', href: '/leaderboard' },
    { label: 'Contributors', href: '/leaderboard' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--muted)]/30">
      <div className="container-wide py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg">CampusVault</span>
            </Link>
            <p className="text-sm text-[var(--muted-foreground)] mb-4">
              Your one-stop destination for exam preparation. Access thousands of question papers and notes.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg hover:bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Resources</h3>
            <ul className="space-y-2.5">
              {footerLinks.resources.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Tools</h3>
            <ul className="space-y-2.5">
              {footerLinks.tools.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Community</h3>
            <ul className="space-y-2.5">
              {footerLinks.community.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a 
                  href={GOOGLE_FORM_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                >
                  Upload Resource
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            © {new Date().getFullYear()} CampusVault. All rights reserved.
          </p>
          <p className="text-sm text-[var(--muted-foreground)] flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Students, for Students
          </p>
        </div>
      </div>
    </footer>
  )
}
