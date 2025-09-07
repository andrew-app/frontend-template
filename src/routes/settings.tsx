import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="flex-1 flex items-center justify-center">
      <h1 className="text-4xl font-bold text-sidebar-primary">This is the settings page</h1>
    </div>;
}
