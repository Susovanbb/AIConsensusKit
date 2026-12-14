// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AIConsensusKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AIConsensusKit/i);
    expect(titleElement).toBeInTheDocument();
});
