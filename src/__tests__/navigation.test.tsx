import { render, screen } from '@testing-library/react'
import { TestWrapper } from './test-wrapper'
import { router } from '@/router'
import '@testing-library/jest-dom'

describe('Test navigation', () => {
    test('Should be on Home Page', async () => {
        await router.navigate({
            to: "/"
        })
        render(null, { wrapper: TestWrapper })
        expect(await screen.findByText('Hello World! - This is the home page')).toBeInTheDocument()
    })

    test('Should be on Settings Page', async () => {
        await router.navigate({
            to: "/settings"
        })
        render(null, { wrapper: TestWrapper })
        expect(await screen.findByText('This is the settings page')).toBeInTheDocument()
    })
})