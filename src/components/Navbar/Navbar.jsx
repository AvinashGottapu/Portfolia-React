import React, { useRef, useState } from 'react';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import './Navbar.css';
import logo from '../../assets/AvinasH-logo2.png';
import underline from '../../assets/nav_underline.svg';
import menu_open from '../../assets/menu_open.svg';
import menu_close from '../../assets/menu_close.svg';

const Navbar = () => {
  const [menu, setMenu] = useState('home');
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = '0';
  };

  const closeMenu = () => {
    menuRef.current.style.right = '-350px';
  };

  return (
    <div className='navbar'>
      <img src={logo} alt='logo' class ='logo' />
      <img
        src={menu_open}
        alt='open menu'
        onClick={openMenu}
        className='nav-mob-open'
      />

      <ul ref={menuRef} className='nav-menu'>
        <img
          src={menu_close}
          alt='close menu'
          onClick={closeMenu}
          className='nav-mob-close'
        />

        <li>
          <AnchorLink
            href='#home'
            className='anchor-link'
            onClick={() => setMenu('home')}
          >
            Home
          </AnchorLink>
          {menu === 'home' && <img src={underline} alt='underline' />}
        </li>

        <li>
          <AnchorLink
            href='#about'
            offset='50'
            className='anchor-link'
            onClick={() => setMenu('about')}
          >
            About Me
          </AnchorLink>
          {menu === 'about' && <img src={underline} alt='underline' />}
        </li>

        {/* <li>
          <AnchorLink
            href='#services'
            offset='50'
            className='anchor-link'
            onClick={() => setMenu('services')}
          >
            Services
          </AnchorLink>
          {menu === 'services' && <img src={underline} alt='underline' />}
        </li> */}

        <li>
          <AnchorLink
            href='#work'
            offset='50'
            className='anchor-link'
            onClick={() => setMenu('work')}
          >
            My Work
          </AnchorLink>
          {menu === 'work' && <img src={underline} alt='underline' />}
        </li>

        <li>
          <AnchorLink
            href='#contact'
            offset='50'
            className='anchor-link'
            onClick={() => setMenu('contact')}
          >
            Contact
          </AnchorLink>
          {menu === 'contact' && <img src={underline} alt='underline' />}
        </li>
      </ul>

      <div className='nav-connect'>
        <AnchorLink href='#contact' offset='50' className='anchor-link'>
          Contact With Me
        </AnchorLink>
      </div>
    </div>
  );
};

export default Navbar;
