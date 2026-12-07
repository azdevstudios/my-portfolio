import { Link, NavLink } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaUpwork } from "react-icons/fa6";
import usePortfolio from "../hooks/usePortfolio";

export default function Footer() {
  const { profile } = usePortfolio();
  const socials = [{ name: "GitHub", href: profile.github, Icon: FaGithub },{ name: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },{ name: "Upwork", href: profile.upwork, Icon: FaUpwork }];
  return <footer className="site-footer"><div className="footer-inner">
    <Link to="/" className="brand" aria-label="Ali Zain home">AZ<span>.</span></Link>
    <p className="footer-credit">© {new Date().getFullYear()} {profile.name}.<span> Crafted with care.</span></p>
    <nav className="footer-links" aria-label="Footer navigation"><NavLink to="/about">About</NavLink><NavLink to="/projects">Work</NavLink><NavLink to="/contact">Contact</NavLink></nav>
    <div className="footer-socials" aria-label="Social profiles">{socials.filter(({ href }) => href).map(({ name, href, Icon }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label={`${name} (opens in a new tab)`}><Icon size={16} aria-hidden="true" /></a>)}</div>
  </div></footer>;
}
