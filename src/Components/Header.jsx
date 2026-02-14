import React from "react";
import { Link, NavLink } from "react-router";

const Header = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm mb-10">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 space-x-5 text-lg font-bold">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>{" "}
          </li>
          <li>
            <NavLink to="/login">Login</NavLink>{" "}
          </li>
          <li>
            <NavLink to="/register">Register</NavLink>{" "}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
