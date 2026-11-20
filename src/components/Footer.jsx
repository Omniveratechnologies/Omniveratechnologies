import Logo from "./Logo";
import { company } from "../data/content";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="container border-t border-line py-9 text-[12px] text-fog-dim">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <Logo size={22} />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <NavLink
            to="/privacy-policy"
            className="transition-colors hover:text-brand-300"
          >
            Privacy Policy
          </NavLink>
          <span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
