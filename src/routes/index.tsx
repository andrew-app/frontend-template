import { createFileRoute } from '@tanstack/react-router'

const Home = () => (
    <div className="flex-1 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-sidebar-primary">Hello World! - This is the home page</h1>
    </div>
);

export const Route = createFileRoute('/')({
  component: Home,
})


