import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ResourceDetail } from '@/components/resource-detail'
import { getHealthGuideBySlug, healthGuides } from '@/lib/health-guides'

type ResourcePageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return healthGuides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getHealthGuideBySlug(slug)

  if (!guide) {
    return { title: 'Health guide | Her Cycle Project' }
  }

  return {
    title: `${guide.title} | Her Cycle Project`,
    description: guide.intro,
    openGraph: {
      title: `${guide.title} | Her Cycle Project`,
      description: guide.intro,
      type: 'article',
    },
  }
}

export default async function ResourcePage({ params }: ResourcePageProps) {
  const { slug } = await params
  const guide = getHealthGuideBySlug(slug)

  if (!guide) {
    notFound()
  }

  return <ResourceDetail resource={guide} />
}
