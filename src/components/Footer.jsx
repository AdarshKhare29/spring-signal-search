import { profile } from '../data/profile';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span>Spring</span>
        <strong>Signal</strong>
      </div>

      <p>Searchspring product search experience built with React.</p>

      <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label={`${profile.name} LinkedIn profile`}>
        <span className="linkedin-mark">in</span>
        <span>LinkedIn</span>
      </a>
    </footer>
  );
};

export default Footer;
