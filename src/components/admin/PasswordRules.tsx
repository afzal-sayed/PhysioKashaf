'use client'

import { useFormFields } from '@payloadcms/ui'

import { passwordProblems, passwordRules } from '@/lib/password'

/** Live checklist shown in the admin wherever a password is being set. The server checks again. */
export function PasswordRules() {
  const { password, email, name } = useFormFields(([fields]) => ({
    password: fields.password,
    email: fields.email?.value as string | undefined,
    name: fields.name?.value as string | undefined,
  }))
  if (!password) return null

  const value = String(password.value ?? '')
  const problems = passwordProblems(value, { email, name })
  return (
    <div style={{ marginBottom: 'var(--base)' }}>
      <strong>A new password needs:</strong>
      <ul style={{ listStyle: 'none', margin: '6px 0 0', padding: 0 }}>
        {passwordRules.map(({ rule, text }) => {
          const met = value !== '' && !problems.includes(rule)
          return (
            <li key={rule} style={{ color: met ? 'var(--theme-success-600)' : 'var(--theme-elevation-650)' }}>
              <span aria-hidden="true">{met ? '✓' : '○'} </span>
              {text}
              <span style={{ position: 'absolute', clipPath: 'inset(50%)', width: 1, height: 1, overflow: 'hidden' }}>{met ? ' (done)' : ' (still needed)'}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
