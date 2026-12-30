import { render } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('motion/react', async importOriginal => ({
    ...await importOriginal<typeof import('motion/react')>(),
    useReducedMotion: () => true,
}))

vi.mock('@/hooks/use-prefers-fine-hover', () => ({ usePrefersFineHover: () => false }))

vi.mock('@/components/catalog/effect-preview', () => ({
    EffectPreview: ({ slug }: { slug: string }) => <div>{slug} preview</div>,
}))

vi.mock('@/components/block/hover-img', () => ({
    HoverImg: ({ projects }: { projects: { title: string }[] }) => (
        <div>{projects.map(project => <span key={project.title}>{project.title}</span>)}</div>
    ),
}))

vi.mock('@/components/catalog/status-bars-preview', () => ({ StatusBarsPreview: () => <div>Status Bars preview</div> }))
vi.mock('@/components/catalog/active-sessions-preview', () => ({ ActiveSessionsPreview: () => <div>Active Sessions preview</div> }))
vi.mock('@/components/catalog/analytics-dashboard-preview', () => ({ AnalyticsDashboardPreview: () => <div>Analytics Dashboard preview</div> }))
vi.mock('@/components/catalog/dashboard-shell-preview', () => ({ DashboardShellPreview: () => <div>Dashboard Shell preview</div> }))

import { ComponentsGrid } from '@/components/catalog/components-grid'

describe('component gallery order', () => {
    beforeEach(() => {
        vi.stubGlobal('IntersectionObserver', class {
            observe() {}
            unobserve() {}
            disconnect() {}
        })
    })

    it('keeps Analytics Dashboard featured with Parallax Slider starting the grid', () => {
        const { container } = render(<ComponentsGrid />)
        expect(container.querySelector('.component-showcase-featured a[aria-label]'))
            .toHaveAttribute('href', '/docs/analytics-dashboard')
        const links = container.querySelectorAll('.component-showcase-grid a[aria-label$=" documentation"]')
        expect([...links].map(link => link.getAttribute('href'))).toEqual([
            '/docs/parallax-slider', '/docs/v-prism', '/docs/dashboard-shell', '/docs/active-sessions', '/docs/status-bars', '/docs/discover-button', '/docs/split-showcase', '/docs/art-gallery', '/docs/hover-img',
            '/docs/draggable-marquee', '/docs/text-stream', '/docs/flip-text',
        ])
    })

    it('marks only the newest gallery cards as New and leaves the featured card unbadged', () => {
        const { container } = render(<ComponentsGrid />)
        const badged = [...container.querySelectorAll('.component-showcase-grid .component-showcase-badge')]
            .map(badge => badge.closest('article')?.querySelector('a[aria-label]')?.getAttribute('href'))
        expect(badged).toEqual(['/docs/parallax-slider', '/docs/dashboard-shell', '/docs/active-sessions', '/docs/status-bars', '/docs/discover-button'])
        expect(container.querySelector('.component-showcase-featured .component-showcase-badge')).toBeNull()
    })
})
