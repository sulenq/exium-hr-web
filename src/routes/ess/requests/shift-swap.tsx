import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ess/requests/shift-swap')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/ess/requests/shift-swap"!</div>
}
