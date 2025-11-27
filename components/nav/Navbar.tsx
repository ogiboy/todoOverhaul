'use client';

import { useState } from 'react';

import Image from 'next/image';
// import { FaUserLarge, FaUserLargeSlash } from 'react-icons/fa6';
import appLogo from '../../app/favicon.ico';
import { User, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '@/components/ui/input-group';

import { Spinner } from '@/components/ui/spinner';

const Navbar = () => {
  const [isMenuHovered, setIsMenuHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuHover = () => {
    console.log('Menu hovered');
    setIsMenuHovered(true);
  };

  const handleMouseLeave = () => {
    console.log('Mouse left menu area');
    setIsMenuHovered(false);
  };

  const handleMenu = () => {
    console.log('Menu clicked');
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <nav className="border-2 border-black min-h-[50px] min-w-max p-3 relative right-0">
      <ul className="min-h-max flex justify-between items-center ">
        <li className="border border-white">
          <Image
            src={appLogo}
            alt="todoApp Logo"
            width={32}
            height={32}
            className="border border-white"
          />
        </li>

        <li className="border border-white">
          <div
            onMouseEnter={() => handleMenuHover()}
            onMouseLeave={() => handleMouseLeave()}
          >
            {isMenuHovered ? (
              <User size={24} onClick={() => handleMenu()} />
            ) : (
              <Menu size={24} />
            )}
          </div>
        </li>
      </ul>
      <div
        className={`border-2 border-black w-60 ${
          isMenuOpen ? 'absolute right-3 top-20' : 'hidden'
        } p-2 mt-2`}
      >
        <InputGroup>
          <InputGroupInput placeholder="Your username" />
          <InputGroupAddon>icon</InputGroupAddon>
        </InputGroup>

        <InputGroup>
          <InputGroupInput placeholder="Password" />
          <InputGroupAddon>icon</InputGroupAddon>
        </InputGroup>

        <InputGroup>
          <InputGroupAddon>
            <Spinner />
          </InputGroupAddon>
          <InputGroupButton>Sign up</InputGroupButton>
          <InputGroupButton>Log in</InputGroupButton>
        </InputGroup>
      </div>
    </nav>
  );
};
export default Navbar;
