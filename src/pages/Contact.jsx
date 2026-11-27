import PageHeader from '../components/PageHeader';
import ContactBlock from '../components/ContactBlock';
import { photos } from '../content/photos';

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Contact & Location" intro="Call, message or visit the clinic in Mulund West, Mumbai. Appointment requests are confirmed by the clinic." photo={photos.contact} />
      <ContactBlock heading="Visit or write to us" />
    </>
  );
}
