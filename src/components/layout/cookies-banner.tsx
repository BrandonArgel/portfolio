'use client'

import { Cookie, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { setCookieConsent } from '@/features/shared/actions/cookies-action'
import { Link } from '@/i18n/navigation'
import { track } from '@/lib/analytics/events'
import { assertNever } from '@/utils/result'

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const t = useTranslations('components.layout.cookie_banner')
  const tGlobal = useTranslations('common.actions')

  useEffect(() => {
    const hasConsentCookie = document.cookie
      .split('; ')
      .some((entry) => entry.startsWith('cookie-consent='))
    if (!hasConsentCookie) {
      setIsVisible(true)
    }
  }, [])

  const persistConsent = async (accepted: boolean) => {
    setIsVisible(false)
    const [err] = await setCookieConsent(accepted)

    if (err) {
      switch (err.reason) {
        case 'COOKIE_WRITE_FAILED':
          console.error('Failed to persist cookie consent:', err.details)
          setIsVisible(true)
          return
        default:
          return assertNever(err.reason)
      }
    }

    track(accepted ? 'Cookie_Accepted' : 'Cookie_Rejected')
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex w-[90%] max-w-2xl -translate-x-1/2 flex-col gap-4 rounded-xl border border-border bg-background p-4 shadow-2xl sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          {t('message')}{' '}
          <Link href="/privacy-policy" className="underline hover:text-primary">
            {t('privacy_policy')}
          </Link>
          .
        </p>
      </div>

      <div className="flex justify-end-safe shrink-0 items-center gap-2">
        <Button size="sm" onClick={() => persistConsent(true)}>
          {tGlobal('accept')}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => persistConsent(false)}
          aria-label={t('close_banner')}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
