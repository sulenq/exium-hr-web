import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/hr/employees/change-requests')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/hr/employees/change-requests"!</div>
}
