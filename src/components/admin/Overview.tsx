import type { ServerProps } from 'payload'

import { dashboardFacts } from '@/lib/dashboard'
import { formatIndianTime } from '@/lib/format'

import styles from './Overview.module.css'

const number = new Intl.NumberFormat('en-IN')

function Fact({ value, label, alert }: { value: number; label: string; alert?: boolean }) {
  return (
    <div className={styles.fact} data-alert={alert || undefined}>
      <dt>{label}</dt>
      <dd>{number.format(value)}</dd>
    </div>
  )
}

/** The top of the first admin screen: enquiries waiting for an answer, and how many people visit. */
export async function Overview({ payload, user }: ServerProps) {
  if (!user) return null
  const { enquiries, visits, reviews } = await dashboardFacts(payload, user)
  if (!enquiries) return null
  const list = `${payload.config.routes.admin}/collections/enquiries`

  return (
    <div className={styles.overview}>
      {reviews !== null && reviews > 0 && (
        <p className={styles.todo}>
          <a href={`${payload.config.routes.admin}/collections/reviews?where[or][0][and][0][_status][equals]=draft`}>
            {reviews === 1 ? '1 review waits' : `${reviews} reviews wait`} for your approval
          </a>
        </p>
      )}
      <section aria-labelledby="overview-enquiries">
        <h2 id="overview-enquiries">Enquiries</h2>
        <dl className={styles.facts}>
          <Fact value={enquiries.new} label="New" />
          <Fact value={enquiries.overdue} label="Waiting over a day" alert={enquiries.overdue > 0} />
          <Fact value={enquiries.month} label="Last 30 days" />
        </dl>
        {enquiries.waiting.length > 0 ? (
          <>
            <h3>Waiting longest</h3>
            <ul className={styles.rows}>
              {enquiries.waiting.map((e) => (
                <li key={e.id}>
                  <a href={`${list}/${e.id}`}>{e.name}</a>
                  <span>{formatIndianTime(e.createdAt)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>Every enquiry has been answered.</p>
        )}
        <p className={styles.actions}>
          <a href={`${list}?where[or][0][and][0][status][equals]=new`}>See all new enquiries</a>
          {visits && (
            <a href={`${payload.config.routes.api}/enquiries/export`} download>
              Download all as a spreadsheet
            </a>
          )}
        </p>
      </section>

      {visits && (
        <section aria-labelledby="overview-visits">
          <h2 id="overview-visits">Visitors</h2>
          <dl className={styles.facts}>
            <Fact value={visits.week} label="Page views, last 7 days" />
            <Fact value={visits.weekBefore} label="The 7 days before" />
            <Fact value={visits.month} label="Last 30 days" />
          </dl>
          {visits.top.length > 0 ? (
            <>
              <h3>Most opened pages, last 30 days</h3>
              <ul className={styles.rows}>
                {visits.top.map((p) => (
                  <li key={p.path}>
                    <a href={p.path}>{p.path === '/' ? 'Home page' : p.path}</a>
                    <span>{number.format(p.views)}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>Page views will appear here once people visit. Your own visits while signed in are not counted.</p>
          )}
        </section>
      )}
    </div>
  )
}
