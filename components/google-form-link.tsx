import { GOOGLE_FORM_URL } from '@/lib/constants'

interface GoogleFormLinkProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export function GoogleFormLink({ children, className, onClick }: GoogleFormLinkProps) {
  return (
    <a
      href={GOOGLE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
    >
      {children}
    </a>
  )
}
