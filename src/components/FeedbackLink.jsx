import { legalConfig } from '../legal/config.js';

// Feedback goes to whoever runs this copy of Nutrily, by email. Nutrily sends nothing itself: both links just open a
// ready-written message that the person reads and sends. The first opens Gmail in a new tab; the second uses whatever
// email app the device has. Shows nothing until a contact address has been set.
export default function FeedbackLink() {
  if (!legalConfig.email) return null;
  const to = encodeURIComponent(legalConfig.email);
  const subject = encodeURIComponent('Nutrily feedback');
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}`;
  return (
    <span className="feedback">
      <a className="link-btn" href={gmail} target="_blank" rel="noopener noreferrer">
        Send feedback
      </a>{' '}
      <a className="link-btn small" href={`mailto:${legalConfig.email}?subject=${subject}`}>
        (use another email app)
      </a>
    </span>
  );
}
