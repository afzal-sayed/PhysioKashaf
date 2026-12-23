import { ValidationError, type CollectionBeforeOperationHook } from 'payload'

import { passwordProblems, passwordRules } from '../lib/password'

/** Runs before a user is added, a password is changed or a password is reset, so no route skips it. */
export const requireStrongPassword: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  if (operation !== 'create' && operation !== 'update' && operation !== 'resetPassword') return args
  const { data, id } = args as { data?: { password?: unknown; email?: string; name?: string; token?: string }; id?: number | string }
  const password = data?.password
  if (password === undefined || password === null || password === '') return args

  let saved: { email?: string | null; name?: string | null } | undefined
  if (operation === 'update' && id !== undefined) {
    saved = (await req.payload.findByID({ collection: 'users', id, depth: 0, disableErrors: true, req })) ?? undefined
  } else if (operation === 'resetPassword' && data?.token) {
    const found = await req.payload.db.findOne<{ id: number; email?: string; name?: string }>({
      collection: 'users',
      where: { resetPasswordToken: { equals: data.token } },
      req,
    })
    saved = found ?? undefined
  }

  const problems = passwordProblems(String(password), { email: data?.email ?? saved?.email, name: data?.name ?? saved?.name })
  if (problems.length > 0) {
    const needs = passwordRules.filter((r) => problems.includes(r.rule)).map((r) => r.text)
    throw new ValidationError({
      collection: 'users',
      errors: [{ path: 'password', message: `This password is not strong enough. It needs: ${needs.join('; ')}.` }],
    })
  }
  return args
}
