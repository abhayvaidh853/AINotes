import { NavLink } from "react-router-dom";

import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";

import {
  BookOpen,
  Home,
  FileText,
} from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner">

        <NavLink to="/" className="brand">
          <span className="brand-icon">
            <BookOpen size={20} aria-hidden="true" />
          </span>

          <span>AI Notes Summarizer</span>
        </NavLink>

        <div className="nav-links">

          <NavLink to="/" end>
            <Home size={18} />
            Home
          </NavLink>

          <NavLink to="/notes">
            <FileText size={18} />
            Summarizer
          </NavLink>

        </div>

        <div className="auth-buttons">

          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="login-btn">
                Login
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="signup-btn">
                Sign Up
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;