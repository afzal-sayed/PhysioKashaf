'use client'

import { useSyncExternalStore } from 'react'

import { noticeShows, type NoticeContent } from '@/lib/notice'

import styles from './Notice.module.css'

/** A short message above the header, such as a holiday closure. Pages are built ahead, so the browser checks the dates again. */
export function Notice({ notice, atBuild }: { notice: NoticeContent; /** Whether it was showing when the page was built. */ atBuild: boolean }) {
  const shows = useSyncExternalStore(
    () => () => {},
    () => noticeShows(notice),
    () => atBuild,
  )
  if (!shows) return null
  return (
    <aside className={styles.notice} aria-label="Notice">
      <p className="wrap">{notice.text}</p>
    </aside>
  )
}
