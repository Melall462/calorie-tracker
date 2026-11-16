import { legalConfig } from '../legal/config.js';

// Opens the person's own email app with a message to whoever runs this copy of Nutrily. Nothing is sent by Nutrily itself.
// Shows nothing until a contact address has been set.
export default function FeedbackLink() {
  if (!legalConfig.email) return null;
  const href = `mailto:${legalConfig.email}?subject=${encodeURIComponent('Nutrily feedback')}`;
  return (
    <a className="link-btn" href={href}>
      Send feedback
    </a>
  );
}
