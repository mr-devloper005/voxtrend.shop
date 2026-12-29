import type { TaskKey } from '@/lib/site-config'

export type TaskPageVoice = {
  // eyebrow, secondaryNote and chips are read by the locked src/components task list.
  eyebrow: string
  secondaryNote: string
  chips: string[]
  headline: string
  description: string
  filterLabel: string
}

export const taskPageVoices = {
  article: { eyebrow: 'Articles', secondaryNote: '', chips: [], headline: 'Articles', description: 'Guides, advice and stories, newest first.', filterLabel: 'Filter articles by category' },
  classified: { eyebrow: 'Classifieds', secondaryNote: '', chips: [], headline: 'Classifieds', description: 'Offers, jobs and announcements, newest first.', filterLabel: 'Filter classifieds by category' },
  sbm: { eyebrow: 'Bookmarks', secondaryNote: '', chips: [], headline: 'Bookmarks', description: 'Links and resources worth saving.', filterLabel: 'Filter bookmarks by category' },
  profile: { eyebrow: 'Profiles', secondaryNote: '', chips: [], headline: 'Profiles', description: 'People and businesses on the site.', filterLabel: 'Filter profiles by category' },
  pdf: { eyebrow: 'Documents', secondaryNote: '', chips: [], headline: 'Documents', description: 'Guides and reports to read or download.', filterLabel: 'Filter documents by category' },
  listing: { eyebrow: 'Listings', secondaryNote: '', chips: [], headline: 'Business listings', description: 'Find a business and get its contact details.', filterLabel: 'Filter listings by category' },
  image: { eyebrow: 'Images', secondaryNote: '', chips: [], headline: 'Images', description: 'Photo posts and galleries, newest first.', filterLabel: 'Filter images by category' },
} satisfies Record<TaskKey, TaskPageVoice>
