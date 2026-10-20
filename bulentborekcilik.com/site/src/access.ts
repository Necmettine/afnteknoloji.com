import type { Access, FieldAccess } from 'payload'

export type Role = 'admin' | 'editor' | 'orders'

export const roleOptions: { label: string; value: Role }[] = [
  { label: 'Yönetici', value: 'admin' },
  { label: 'Editör', value: 'editor' },
  { label: 'Sipariş Operasyonu', value: 'orders' },
]

type MaybeUser = { roles?: Role[] | null } | null | undefined

export const hasRole = (user: MaybeUser, ...roles: Role[]): boolean =>
  Boolean(user?.roles?.some((role) => role === 'admin' || roles.includes(role)))

export const anyone: Access = () => true
export const loggedIn: Access = ({ req }) => Boolean(req.user)
export const admins: Access = ({ req }) => hasRole(req.user as MaybeUser)
export const editors: Access = ({ req }) => hasRole(req.user as MaybeUser, 'editor')
export const operations: Access = ({ req }) => hasRole(req.user as MaybeUser, 'orders')

export const adminField: FieldAccess = ({ req }) => hasRole(req.user as MaybeUser)

/** Content the public site reads: everyone may read, editors may write. */
export const publicContent = {
  read: anyone,
  create: editors,
  update: editors,
  delete: editors,
}
