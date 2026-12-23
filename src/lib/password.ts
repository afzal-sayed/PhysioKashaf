export type PasswordRule = 'length' | 'upper' | 'lower' | 'number' | 'symbol' | 'common' | 'personal'

export const MIN_LENGTH = 12
const MAX_LENGTH = 128

export const passwordRules: { rule: PasswordRule; text: string }[] = [
  { rule: 'length', text: `${MIN_LENGTH} to ${MAX_LENGTH} characters` },
  { rule: 'upper', text: 'A capital letter' },
  { rule: 'lower', text: 'A small letter' },
  { rule: 'number', text: 'A number' },
  { rule: 'symbol', text: 'A symbol, such as - ! @ #' },
  { rule: 'common', text: 'No common words or patterns, such as “password” or “12345”' },
  { rule: 'personal', text: 'Not your name or email' },
]

const COMMON = ['password', 'passw0rd', 'qwerty', 'asdfgh', 'letmein', 'welcome', 'iloveyou', 'admin', '12345', '54321', 'abcde', 'physio', 'kashaf']

/** Which rules a password breaks. Shared by the server check and the live checklist in the admin. */
export function passwordProblems(password: string, who: { email?: string | null; name?: string | null }): PasswordRule[] {
  const lower = password.toLowerCase()
  const plain = lower.replace(/@/g, 'a').replace(/\$/g, 's').replace(/0/g, 'o').replace(/3/g, 'e')
  const personal = [...(who.email ?? '').split('@')[0].split(/[^a-z0-9]+/i), ...(who.name ?? '').split(/\s+/)]
    .map((p) => p.toLowerCase())
    .filter((p) => p.length >= 4)
  const broken: Record<PasswordRule, boolean> = {
    length: password.length < MIN_LENGTH || password.length > MAX_LENGTH,
    upper: !/\p{Lu}/u.test(password),
    lower: !/\p{Ll}/u.test(password),
    number: !/\d/.test(password),
    symbol: !/[^\p{L}\p{N}\s]/u.test(password),
    common: /(.)\1{3}/.test(password) || COMMON.some((w) => lower.includes(w) || plain.includes(w)),
    personal: personal.some((p) => lower.includes(p)),
  }
  return passwordRules.map((r) => r.rule).filter((r) => broken[r])
}
