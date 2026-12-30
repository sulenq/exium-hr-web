import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ess/schedules')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/ess/schedules"!</div>
}
