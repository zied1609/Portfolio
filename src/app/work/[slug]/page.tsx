import React from 'react'
import { notFound } from 'next/navigation'
import { getProjectBySlug, projects } from '@/data/projects'
import { CaseStudyView } from '@/components/work/CaseStudyView'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug)
  if (!project) return {}
  return {
    title: `${project.title} — Zied Belghith`,
    description: project.summary.en,
  }
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()
  return <CaseStudyView project={project} />
}
