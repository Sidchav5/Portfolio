import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the updated portfolio and links to the current resume and papers', () => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  render(<App />);
  expect(screen.getAllByText(/9\.33/).length).toBeGreaterThan(1);
  expect(screen.getByText(/Navanvesha Foundation/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /BankFlow/ })).toHaveAttribute(
    'href', 'https://github.com/Sidchav5/Banking_System_Service'
  );
  expect(screen.getAllByRole('link', { name: /View Publication/ })).toHaveLength(2);
  const resumes = screen.getAllByRole('link', { name: /View my resume/i });
  expect(resumes).toHaveLength(2);
  resumes.forEach(link => expect(link).toHaveAttribute('href', '/resume.html'));
});
