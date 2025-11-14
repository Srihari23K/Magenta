// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders without crashing', () => {
  render(<App />);
  // Just ensure the viewport role exists
  expect(screen.getByRole('region', { name: /Magenta slideshow/i })).toBeInTheDocument();
});
