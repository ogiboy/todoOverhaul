'use client';

import { useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
// import { FaUserLarge, FaUserLargeSlash } from 'react-icons/fa6';
import appLogo from '../../app/favicon.ico';
import { User, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group';

import { Spinner } from '@/components/ui/spinner';

function DropMenu({
  isMenuOpen,
  handleMenu,
}: {
  isMenuOpen: boolean;
  handleMenu: () => void;
}) {
  return (
    <form action="">
      <DropdownMenu
        modal={false}
        open={isMenuOpen}
        onOpenChange={() => handleMenu()}
      >
        <DropdownMenuTrigger asChild>
          <User size={24} />
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-[200px] h-[300px] ">
          <DropdownMenuItem>
            <InputGroup>
              <InputGroupInput placeholder="Your username" />
              <InputGroupAddon>icon</InputGroupAddon>
            </InputGroup>
          </DropdownMenuItem>

          <DropdownMenuItem>
            <InputGroup>
              <InputGroupInput placeholder="Password" />
              <InputGroupAddon>icon</InputGroupAddon>
            </InputGroup>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <InputGroup>
            <InputGroupAddon>
              <Spinner />
            </InputGroupAddon>

            <InputGroupButton>Sign up</InputGroupButton>
            <InputGroupButton>Log in</InputGroupButton>
          </InputGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </form>
  );
}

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
    <nav className="border-2 border-black min-h-[50px] max-w-screen absolute top-[20px] right-5 left-5">
      <ul className="min-h-max min-w-max flex justify-between items-center relative right-0 left-0">
        <li className="border border-black rounded-b-xl rounded-t-md w-[50px] h-[50px] flex justify-center items-center cursor-pointer">
          <Link href="/">
            <Image
              src={appLogo}
              alt="todoApp Logo"
              width={50}
              height={50}
              className="object-contain"
            />
          </Link>
        </li>

        <li
          onMouseEnter={() => handleMenuHover()}
          onMouseLeave={() => handleMouseLeave()}
          className="border border-black rounded-b-xl rounded-t-md w-[50px] h-[50px] flex justify-center items-center cursor-pointer transition-all duration-500"
        >
          <Menu
            size={24}
            className={`absolute transition-all duration-500 ${
              isMenuHovered
                ? 'opacity-0 scale-75 pointer-events-none'
                : 'opacity-100 scale-100 block'
            }`}
          />

          {/* Dropdown */}
          <div
            className={`absolute transition-all duration-500 ${
              isMenuHovered
                ? 'opacity-100 scale-100 block'
                : 'opacity-0 scale-75 pointer-events-none'
            }`}
          >
            <DropMenu isMenuOpen={isMenuOpen} handleMenu={handleMenu} />
          </div>
        </li>
      </ul>
    </nav>
  );
};
export default Navbar;
