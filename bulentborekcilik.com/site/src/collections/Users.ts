import type { CollectionConfig } from 'payload'

import { adminField, admins, loggedIn, roleOptions } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Yönetici', plural: 'Yöneticiler' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'roles'],
    group: 'Yönetim',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
  },
  access: {
    read: loggedIn,
    create: admins,
    delete: admins,
    update: ({ req }) =>
      Boolean(req.user) && (req.user!.roles?.includes('admin') || { id: { equals: req.user!.id } }),
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        // The very first account (create-first-user screen) must be able to manage everything.
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.roles = ['admin']
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', label: 'Ad Soyad', type: 'text', required: true },
    {
      name: 'roles',
      label: 'Roller',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['editor'],
      options: roleOptions,
      access: { create: adminField, update: adminField },
      saveToJWT: true,
    },
  ],
}
