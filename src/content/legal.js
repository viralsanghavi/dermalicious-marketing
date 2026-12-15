// Client's own legal text from the PDF. Changes: "dental" -> "dermatological" (privacy 2); known contact facts filled in;
// date, legal entity and website URL stay as bracketed placeholders for the client.
import { site } from './site.js';

const contact = (name) => ({
  heading: name,
  paragraphs: [`Address: ${site.address.full}`, `Email: ${site.email}`, `Phone: ${site.phone}`],
});

export const legal = {
  terms: [
    {
      heading: 'Terms & Conditions',
      paragraphs: [
        'Last Updated: [Insert Date]',
        'Welcome to Dermalicious by Dr. Bindiya Mukhi Kataria ("Dermalicious", "we", "our" or "us"). These Terms & Conditions govern your access to and use of our website, [Insert Official Website URL] ("Website"), and the information and services made available through it.',
        'By accessing or using this Website, you acknowledge that you have read, understood and agreed to these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using the Website.',
        'These Terms & Conditions are governed by the applicable laws of the Republic of India.',
      ],
    },
    {
      heading: '1. Ownership and Acceptance of Terms',
      paragraphs: [
        'This Website is owned and operated by [Insert Legal Entity Name], operating under the name Dermalicious by Dr. Bindiya Mukhi Kataria, located at Mulund West, Mumbai, Maharashtra, India.',
        'By accessing and using this Website, you agree to comply with these Terms & Conditions and all applicable laws and regulations.',
        'We reserve the right to revise, modify or update these terms periodically. Any changes will be published on this page along with the revised date. Your continued use of the Website following such updates will be subject to the revised terms.',
      ],
    },
    {
      heading: '2. Website Information and Disclaimer of Warranties',
      paragraphs: [
        'The Website provides general information about Dermalicious, its departments, medical services, aesthetic procedures, wellness facilities, practitioners and available consultation services.',
        'While we endeavour to maintain accurate and updated information, we do not guarantee that all Website content will always be complete, current, uninterrupted or error-free.',
        'The Website and its content are provided on an "as available" basis, subject to applicable laws.',
        'We do not warrant that the Website will operate without interruptions, technical errors or security vulnerabilities. Users are responsible for taking appropriate precautions while accessing online content.',
      ],
    },
    {
      heading: '3. Medical Information Disclaimer',
      paragraphs: [
        'All medical, dermatological, aesthetic, wellness and recovery-related information published on this Website is intended for general educational and informational purposes only.',
        'The information provided does not constitute medical advice, diagnosis, prescription or a recommendation for any specific treatment or procedure.',
        'Information about treatments, technologies, equipment and wellness services should not be interpreted as a guarantee of suitability or clinical outcomes.',
        'Individual treatment decisions require appropriate consultation, medical history review and clinical assessment by a qualified healthcare professional.',
        'The suitability of any procedure or wellness service depends on individual circumstances, medical history, potential contraindications and the professional assessment of the treating practitioner.',
        'Visitors should not delay seeking appropriate medical attention or disregard professional medical advice based on information obtained from this Website.',
        'In case of a medical emergency, please contact an appropriate emergency medical service rather than relying on this Website.',
      ],
    },
    {
      heading: '4. Treatments, Procedures and Wellness Services',
      paragraphs: [
        'Dermalicious provides information about dermatological care, aesthetic procedures, hair restoration and selected wellness and recovery facilities.',
        'The availability of any treatment or service mentioned on the Website is subject to:',
      ],
      bullets: [
        'Individual clinical assessment and suitability.',
        'Availability of the relevant practitioner and facility.',
        'Applicable medical and safety protocols.',
        'Regulatory requirements and professional standards.',
        'The clinical judgement of the treating practitioner.',
      ],
      after: [
        'Not every treatment or procedure is appropriate for every individual.',
        'Information about potential benefits, risks, limitations, preparation requirements and aftercare should be discussed with the relevant healthcare professional before proceeding.',
        'Treatment outcomes may vary between individuals. No particular result or outcome is guaranteed.',
        'We reserve the right to modify or discontinue services and facilities in accordance with operational, clinical and regulatory requirements.',
      ],
    },
    {
      heading: '5. Appointments and Enquiries',
      paragraphs: [
        'Visitors may use the Website to enquire about consultations, treatments, facilities and appointment availability.',
        'Submitting an appointment request or enquiry through the Website does not automatically constitute a confirmed appointment.',
        'Appointments are subject to confirmation by the clinic.',
        'Users are responsible for providing accurate contact information and relevant details when submitting an enquiry.',
        'The clinic may contact users using the details provided to respond to appointment requests, clarify enquiries or communicate relevant appointment information.',
        'Any consultation charges, procedure fees and applicable payment terms will be communicated by the clinic through its authorised channels.',
        'Appointment cancellations, rescheduling and refund conditions, where applicable, will be communicated separately by the clinic.',
      ],
    },
    {
      heading: '6. User Conduct and Responsibilities',
      paragraphs: ['By accessing or using the Website, you agree to:'],
      bullets: [
        'Use the Website only for lawful purposes.',
        'Provide accurate and complete information when submitting enquiries.',
        'Avoid submitting misleading, fraudulent or inappropriate information.',
        'Refrain from attempting unauthorised access to the Website or its systems.',
        'Avoid uploading or transmitting malicious software or harmful content.',
        'Respect the intellectual property rights of Dermalicious and third parties.',
        'Avoid using the Website in a manner that may disrupt its operation or compromise its security.',
      ],
      after: ['You are responsible for maintaining the accuracy of the information you provide through the Website.'],
    },
    {
      heading: '7. Intellectual Property Rights',
      paragraphs: [
        'All Website content, including text, logos, brand elements, graphics, photographs, illustrations, designs, videos, layouts and other materials, is owned by or licensed to [Insert Legal Entity Name] and is protected under applicable intellectual property laws.',
        'The Dermalicious name, branding and associated visual identity may not be reproduced, copied, modified, distributed or commercially used without prior written permission.',
        'Unauthorised use, reproduction or distribution of Website materials is prohibited, except where expressly permitted under applicable law.',
      ],
    },
    {
      heading: '8. Privacy and Data Protection',
      paragraphs: [
        'Your use of this Website is also governed by our Privacy Policy.',
        'Dermalicious may collect personal information voluntarily provided through appointment enquiries, contact forms and other Website interactions.',
        'Such information may include:',
      ],
      bullets: [
        'Name and contact details.',
        'Email address and telephone number.',
        'Appointment and enquiry details.',
        'Other information voluntarily submitted through Website forms.',
      ],
      after: [
        'Personal information will be handled in accordance with our Privacy Policy and applicable Indian data protection laws, including the Digital Personal Data Protection Act, 2023, and applicable rules.',
        'Where required, appropriate consent will be obtained before collecting or processing personal information.',
        'Medical information and other sensitive personal details should only be submitted through designated and appropriately secured channels.',
        'For further information about how personal data is collected, processed, stored and protected, please refer to our Privacy Policy.',
      ],
    },
    {
      heading: '9. Third-Party Links and External Content',
      paragraphs: [
        'The Website may contain links to third-party websites, platforms or services for additional information and convenience.',
        'These external websites operate independently and are not controlled by Dermalicious.',
        'We do not assume responsibility for the accuracy, availability, content, security or privacy practices of third-party websites.',
        'The inclusion of any external link does not constitute an endorsement or recommendation by Dermalicious.',
        'Users accessing third-party websites are encouraged to review their respective terms of use and privacy policies.',
      ],
    },
    {
      heading: '10. Limitation of Liability',
      paragraphs: [
        'To the extent permitted under applicable law, Dermalicious and its authorised operating entity shall not be liable for losses or damages arising solely from:',
      ],
      bullets: [
        'Temporary Website interruptions or technical difficulties.',
        'Errors or omissions in general Website information.',
        'Unavailability of third-party websites or external services.',
        'Unauthorised access or technical issues beyond reasonable operational control.',
        'Reliance on general Website information without seeking appropriate professional advice.',
      ],
      after: [
        'Nothing in these Terms & Conditions shall exclude or restrict any liability that cannot legally be excluded or restricted under applicable Indian law, including liability arising from professional negligence, medical malpractice or statutory consumer rights.',
      ],
    },
    {
      heading: '11. Advertisements and Promotional Content',
      paragraphs: [
        'Any third-party advertisements, external references or sponsored content appearing on the Website, where applicable, are subject to the terms and policies of the respective providers.',
        'The presence of third-party content does not necessarily imply endorsement by Dermalicious.',
        'All information published by Dermalicious shall remain subject to applicable medical, professional and advertising regulations.',
        'The Website shall not be interpreted as offering guaranteed medical outcomes or making representations beyond the information that can be appropriately supported.',
      ],
    },
    {
      heading: '12. Modifications and Website Availability',
      paragraphs: [
        'Dermalicious reserves the right to modify, update, suspend or discontinue any part of the Website, including its content, features or availability, where necessary.',
        'We may also revise these Terms & Conditions to reflect changes in applicable laws, operational requirements or Website functionality.',
        'Users are encouraged to review this page periodically.',
      ],
    },
    {
      heading: '13. Termination and Suspension',
      paragraphs: [
        'We reserve the right to restrict, suspend or terminate access to the Website where necessary, including in cases of suspected misuse, unlawful activity, security concerns or violations of these Terms & Conditions.',
        'Such action will be taken subject to applicable law.',
        'Termination of access does not affect any rights or obligations that have already arisen under applicable law.',
      ],
    },
    {
      heading: '14. Severability',
      paragraphs: [
        'If any provision of these Terms & Conditions is determined to be invalid, unlawful or unenforceable, the remaining provisions shall continue to remain in effect to the extent permitted by applicable law.',
        'Any invalid provision shall be interpreted or modified, where legally permissible, to reflect its original intention as closely as possible.',
      ],
    },
    {
      heading: '15. Entire Agreement',
      paragraphs: [
        "These Terms & Conditions, together with the Website's Privacy Policy and any other applicable policies or notices, constitute the agreement governing your use of the Website.",
        'They supersede any previous Website-related terms or communications concerning the subject matter covered herein, to the extent permitted by law.',
      ],
    },
    {
      heading: '16. Governing Law and Jurisdiction',
      paragraphs: [
        'These Terms & Conditions shall be governed by and interpreted in accordance with the laws of the Republic of India.',
        'Any disputes arising out of or relating to the use of this Website shall be subject to the jurisdiction of the competent courts in Mumbai, Maharashtra, subject to applicable law.',
      ],
    },
    {
      heading: '17. Contact Us',
      paragraphs: [
        'For questions, clarifications or concerns regarding these Terms & Conditions, please contact:',
        'DERMALICIOUS BY DR. BINDIYA KATARIA',
        `Address: ${site.address.full}`,
        `Email: ${site.email}`,
        `Phone: ${site.phone}`,
        'Website: [Insert Official Website URL]',
        'Thank you for visiting Dermalicious.',
        'By continuing to access and use this Website, you acknowledge that you have read and understood these Terms & Conditions and agree to be bound by them, subject to applicable law.',
      ],
    },
  ],

  privacy: [
    {
      heading: 'Privacy Policy',
      paragraphs: [
        'Effective Date: [Insert Date]',
        'At Dermalicious ("we", "our", "us"), we are committed to protecting your privacy and safeguarding your personal and medical information. This Privacy Policy explains how we collect, use, store, and protect your data when you visit our clinic, website, or use our services related to skin, hair, and body.',
      ],
    },
    {
      heading: '1. Information We Collect',
      paragraphs: ['We may collect the following categories of information:'],
    },
    {
      sub: true,
      heading: 'a. Personal Information',
      bullets: ['Name', 'Phone number', 'Email address', 'Age and gender (if voluntarily provided)'],
    },
    {
      sub: true,
      heading: 'b. Health & Treatment Information (Sensitive Personal Data)',
      bullets: [
        'Skin, hair, and body concerns',
        'Medical history and treatment preferences',
        'Consultation details and prescriptions',
        'Before-and-after images (only with your explicit consent)',
      ],
    },
    {
      sub: true,
      heading: 'c. Technical Information',
      bullets: ['IP address', 'Device and browser type', 'Website usage data through cookies and analytics tools'],
    },
    {
      heading: '2. How We Use Your Information',
      paragraphs: ['We use your information to:'],
      bullets: [
        'Schedule and manage appointments',
        'Provide consultations and premium aesthetic and dermatological treatments',
        'Maintain medical records and treatment history',
        'Personalize your experience and recommendations for bespoke care',
        'Send appointment confirmations, reminders, and follow-ups via call, SMS, email, or WhatsApp',
        'Share updates, offers, or marketing communications (only with your consent)',
        'Improve our website, services, and overall patient luxury experience',
      ],
    },
    {
      heading: '3. Consent',
      paragraphs: ['By using our website or submitting your information, you:'],
      bullets: [
        'Consent to the collection and processing of your personal data',
        'Explicitly consent to the processing of sensitive personal data, including health-related information, for consultation and treatment purposes',
      ],
      after: ['You may withdraw your consent at any time by contacting us.'],
    },
    {
      heading: '4. Legal Compliance',
      paragraphs: ['We process your data in accordance with applicable laws, including:'],
      bullets: ['Digital Personal Data Protection Act, 2023', 'Information Technology Act, 2000'],
      after: ['We also strictly follow applicable medical confidentiality and ethical standards.'],
    },
    {
      heading: '5. Sharing of Information',
      paragraphs: ['We do not sell your personal data. We may share your information with:'],
      bullets: [
        'Internal doctors, board-certified specialists, and authorized staff for treatment purposes',
        'Trusted third-party service providers (appointment systems, CRM tools, payment processors)',
        'Legal or regulatory authorities, if required by law',
      ],
      after: ['All parties are required to maintain strict confidentiality and data security.'],
    },
    {
      heading: '6. Data Security & Confidentiality',
      paragraphs: ['We implement appropriate technical and organizational measures, including:'],
      bullets: [
        'Secure servers and encrypted storage',
        'Restricted access to authorized personnel only',
        'Regular monitoring to prevent unauthorized access',
      ],
      after: [
        'All medical and consultation data is treated as strictly confidential. While we take reasonable steps to protect your data, no system is completely secure.',
      ],
    },
    {
      heading: '7. Data Storage & Retention',
      bullets: [
        'Your data may be stored on secure servers in India or with trusted global service providers.',
        'We retain your information only as long as necessary for medical treatment, record-keeping, and legal compliance.',
        'Medical records are retained as per applicable healthcare regulations.',
      ],
    },
    {
      heading: '8. Cookies & Tracking Technologies',
      paragraphs: ['Our website uses cookies to:'],
      bullets: ['Enhance your browsing experience', 'Analyze website traffic and performance', 'Personalize content and services'],
      after: ['You can modify your browser settings to decline cookies if you prefer.'],
    },
    {
      heading: '9. Your Rights',
      paragraphs: ['Under applicable laws, you have the right to:'],
      bullets: [
        'Access your personal data',
        'Request correction or deletion',
        'Withdraw consent for marketing communications',
        'Opt out of promotional messages at any time',
      ],
      after: [`To exercise your rights, please contact us at: ${site.email}`],
    },
    {
      heading: '10. Payments',
      bullets: [
        'We use third-party payment gateways to process transactions.',
        'Dermalicious does not store your card or payment details.',
        'All transactions are processed through secure and compliant platforms.',
        'All prices and transparent pricing models are inclusive of GST.',
      ],
    },
    {
      heading: '11. Age Policy',
      bullets: [
        'Our services are intended for individuals aged 18 and above.',
        'Minors may use our services only with parental or guardian consent.',
      ],
    },
    {
      heading: '12. Third-Party Links',
      paragraphs: [
        'Our website may include links to third-party platforms (such as social media or booking tools). We are not responsible for their privacy practices.',
      ],
    },
    {
      heading: '13. Medical Disclaimer',
      paragraphs: [
        'Information shared through our website, social media, or online consultations is for general guidance only and does not replace professional medical advice from our board-certified specialists.',
        'In case of a medical emergency, please visit the nearest hospital or healthcare provider.',
      ],
    },
    {
      heading: '14. Updates to This Policy',
      paragraphs: [
        'We may update this Privacy Policy periodically. Any changes will be reflected on this page with an updated Effective Date.',
      ],
    },
    contact('15. Contact Us'),
  ],
};
