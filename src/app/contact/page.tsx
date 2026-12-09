import { ContactForm } from '@/features/contact/ContactForm';
export const metadata = { title: 'Contact' };
export default function ContactPage() {
  return <section className="container section"><p className="eyebrow">Get in touch</p><h1>Ask us a question</h1><p className="lead">This form is a local demonstration. Do not enter real personal information.</p><ContactForm/></section>;
}
