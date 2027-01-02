import type { CollectionConfig } from 'payload'

import { isPost } from '../lib/social'
import { contentCollection, contentTeamOnly } from './content'

/** Instagram and YouTube posts for "Follow us", each added by its link. Exercise videos are in Videos. */
export const SocialPosts: CollectionConfig = {
  slug: 'social-posts',
  labels: { singular: 'Social post', plural: 'Social posts' },
  admin: {
    hidden: contentTeamOnly,
    useAsTitle: 'title',
    defaultColumns: ['title', 'url', 'postedAt', '_status'],
    description: 'Posts from your Instagram or YouTube. The latest six appear on the home page and all of them on the Social page. Links to your profiles are under Practice.',
  },
  defaultSort: '-postedAt',
  ...contentCollection('social-posts'),
  fields: [
    {
      name: 'url',
      label: 'Link to the post',
      type: 'text',
      required: true,
      validate: (value: string | null | undefined) => isPost(value ?? '') || 'Paste the link of one public Instagram reel or post, or of one YouTube video or Short.',
      admin: { description: 'On Instagram or YouTube choose Share, then Copy link. The post must be public.' },
    },
    { name: 'title', type: 'text', required: true, maxLength: 80, admin: { description: 'What the post is about. Shown on the card.' } },
    { name: 'image', label: 'Cover photo', type: 'upload', relationTo: 'media', admin: { description: 'Optional. Without one the site’s own pattern is shown. The post itself loads when a visitor presses it.' } },
    { name: 'postedAt', label: 'Date', type: 'date', required: true, defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar', description: 'The newest post comes first.' } },
  ],
}
