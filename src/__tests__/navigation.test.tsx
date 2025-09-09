import { render, screen } from '@testing-library/react'
import { TestWrapper } from './test-wrapper'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'

const setup = () => {
    const user = userEvent.setup()
    return {
        user,
        ...render(null, { wrapper: TestWrapper })
    }
}


describe('Test navigation', () => {
    test('Should be on Home Page', async () => {
        setup()
        expect(await screen.findByText('Hello World! - This is the home page')).toBeInTheDocument()
    })

    test('Should be on Settings Page', async () => {
        const { user } = setup()
        await user.click(await screen.findByRole('button', { name: /Settings/i }))
        expect(await screen.findByText('This is the settings page')).toBeInTheDocument()
    })
})