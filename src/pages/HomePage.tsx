import { ProfileCard } from '../components/ProfileCard'
import { ProjectsGrid } from '../components/ProjectsGrid'
import { PageTransition } from '../components/PageTransition'

export function HomePage() {
  return (
    <PageTransition>
      <div className="flex flex-col lg:flex-row gap-3 p-3">
        <div className="w-full lg:w-[360px] shrink-0">
          <ProfileCard />
        </div>
        <div className="flex-1 min-w-0">
          <ProjectsGrid />
        </div>
      </div>
    </PageTransition>
  )
}
