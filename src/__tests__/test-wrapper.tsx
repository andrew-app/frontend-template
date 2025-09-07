import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import { RouterProvider } from '@tanstack/react-router'
import { router } from '@/router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity
    }
  },
})


export const TestWrapper = ({ children }: { children?: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        {children}
    </QueryClientProvider>
  )
}

