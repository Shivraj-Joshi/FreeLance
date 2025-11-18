import React from "react";

const Header = () => {
  return (
    <>
      <div className="main-container bg text-[#5438dc] bg-white flex p-4 gap-4 justify-around">
        <div className="logo p-2">QualityIQ</div>
        <div className="navbar">
          <ul className="flex p-2 gap-4 bg-amber-50">
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className="admin-control">
          <button className="bg-amber-100 p-2 rounded">Admin</button>
        </div>
      </div>
    </>
  );
};

export default Header;
