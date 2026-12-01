import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.scrollTo = () => {};
});

afterEach(() => {
  window.history.pushState({}, '', '/');
});

test('home page shows the main headline and career guidance', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/software & website development company/i);
  expect(screen.getAllByText(/career guidance/i).length).toBeGreaterThan(0);
});

test('home page has no admin login link', () => {
  render(<App />);
  expect(screen.queryByText(/admin login/i)).not.toBeInTheDocument();
});

test('unknown address shows the page-not-found page', () => {
  window.history.pushState({}, '', '/this-page-does-not-exist');
  render(<App />);
  expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  expect(document.title).toMatch(/page not found/i);
});

test('unknown service shows the page-not-found page', () => {
  window.history.pushState({}, '', '/service/not-a-service');
  render(<App />);
  expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
});

test('career guidance page has the booking form', () => {
  window.history.pushState({}, '', '/career-guidance');
  render(<App />);
  expect(screen.getByRole('button', { name: /book via whatsapp/i })).toBeInTheDocument();
  expect(document.title).toMatch(/career guidance/i);
});

test('privacy policy page renders', () => {
  window.history.pushState({}, '', '/privacy-policy');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /privacy policy/i })).toBeInTheDocument();
});
