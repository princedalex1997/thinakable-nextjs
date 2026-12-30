import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactAndQuoteSection } from '@/components/sections/ContactAndQuoteSection';

describe('ContactAndQuoteSection', () => {
  it('preselects a valid option and shows unmapped service context', () => {
    render(<ContactAndQuoteSection initialService="Education ERP" />);

    const requirement = screen.getByLabelText(/What do you need/i);
    expect(requirement).toHaveValue('Education Technology');
    expect(screen.getByText('Education ERP')).toBeInTheDocument();
  });

  it('shows accessible validation errors and preserves entered values', async () => {
    const user = userEvent.setup();
    render(<ContactAndQuoteSection />);

    const name = screen.getByLabelText(/Full Name/i);
    await user.type(name, 'Asha Rao');
    await user.click(screen.getByRole('button', { name: /Prepare Enquiry/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/Please fix/i);
    expect(name).toHaveValue('Asha Rao');
    expect(name).not.toHaveAttribute('aria-invalid');
    expect(screen.getByLabelText(/Phone Number/i)).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText(/Email Address/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('prepares honest WhatsApp and email handoff instead of claiming success', async () => {
    const user = userEvent.setup();
    render(<ContactAndQuoteSection initialService="Education ERP" />);

    await user.type(screen.getByLabelText(/Full Name/i), 'Asha Rao');
    await user.type(screen.getByLabelText(/Phone Number/i), '+91 98765 43210');
    await user.type(screen.getByLabelText(/Email Address/i), 'asha@example.com');
    await user.type(
      screen.getByLabelText(/Tell us about your requirement/i),
      'We need an education ERP for admissions and attendance.',
    );
    await user.click(screen.getByRole('button', { name: /Prepare Enquiry/i }));

    expect(screen.getByText(/Your enquiry is ready to send/i)).toBeInTheDocument();
    expect(screen.getByText(/Nothing has been sent yet/i)).toBeInTheDocument();
    expect(screen.queryByText(/Requirement Received/i)).not.toBeInTheDocument();

    const whatsapp = screen.getByRole('link', { name: /Continue on WhatsApp/i });
    expect(whatsapp).toHaveAttribute('href', expect.stringContaining('https://wa.me/919035744801'));

    const email = screen.getByRole('link', { name: /Open Email Draft/i });
    expect(email).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:thinkableinnovations@gmail.com'),
    );

    await user.click(screen.getByRole('button', { name: /Edit details/i }));
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Asha Rao');
  });
});
