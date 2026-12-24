import { ArrowUp } from 'lucide-react';
import Brand from './Brand';
import Spotlight from './Spotlight';

export default function Footer() {
  return (
    <footer className="container-x">
      <div className="signature" aria-hidden="true">
        <Spotlight>Yukti Media</Spotlight>
      </div>
      <div className="footer-row">
        <Brand />
        <p>© {new Date().getFullYear()} Yukti Media</p>
        <a href="#home" className="icon-button" aria-label="Back to top"><ArrowUp /></a>
      </div>
    </footer>
  );
}
