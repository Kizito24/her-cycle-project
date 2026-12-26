import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ResourceDetail } from '@/components/resource-detail'
import { campaignPosts, getCampaignPostBySlug } from '@/lib/campaign-posts'

type CampaignPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return campaignPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: CampaignPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getCampaignPostBySlug(slug)

  if (!post) {
    return { title: 'Campaign guide | Her Cycle Project' }
  }

  return {
    title: `${post.title} | Her Cycle Project`,
    description: post.intro,
    openGraph: {
      title: `${post.title} | Her Cycle Project`,
      description: post.intro,
      type: 'article',
    },
  }
}

export default async function CampaignPage({ params }: CampaignPageProps) {
  const { slug } = await params
  const post = getCampaignPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return <ResourceDetail resource={post} />
}
