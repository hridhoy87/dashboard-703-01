'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Navbar,
  Container,
  FormControl,
  InputGroup,
  Dropdown,
  DropdownButton,
  Button,
} from 'react-bootstrap';
import { PersonCircle, Bell } from 'react-bootstrap-icons';
import { HiOutlineArrowRight } from 'react-icons/hi';
import dynamic from 'next/dynamic';


interface TopbarProps {
  onSearch: (section: string, query: string) => void;
}

const Clock = dynamic(() => import('./Clock'), { ssr: false });

const Topbar = ({ onSearch }: TopbarProps) => {
  const [query, setQuery] = useState('');
  const [searchTable, setSearchTable] = useState('---Select--');
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const profileRef = useRef<HTMLDivElement | null>(null);

  const sections = ['Hy Veh', 'Lt Veh', 'Small Arms', 'FCI', 'Others'];

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(searchTable, query.trim());
    }
  };

  // Clock updater
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

 
  return (
    <Navbar bg="light" className="px-4 py-3 shadow-sm position-relative" style={{ zIndex: 10 }}>
      <Container fluid className="justify-content-between align-items-center">
        {/* Left: Welcome */}
        <span className="fw-semibold fs-5">Welcome...!</span>

        {/* Center: Search */}
        <InputGroup style={{ maxWidth: '600px' }}>
          <DropdownButton
            variant="outline-secondary"
            title={searchTable.replace('-', ' ').toUpperCase()}
            id="search-dropdown"
            onSelect={(key) => key && setSearchTable(key)}
          >
            {sections.map((sec) => {
              const key = sec.toLowerCase().replace(/\s+/g, '-');
              return (
                <Dropdown.Item key={key} eventKey={key}>
                  {sec}
                </Dropdown.Item>
              );
            })}
          </DropdownButton>
          <FormControl
            type="search"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Button variant="primary" onClick={handleSearch}>
            Search
          </Button>
        </InputGroup>

        {/* Right: Clock + Bell + Profile */}
        <div className="d-flex align-items-center gap-3">
          {/* Clock & Date */}
          <div className="text-end">
            <Clock />
          </div>

          {/* Notification Bell */}
          <Bell size={20} className="text-secondary cursor-pointer" title="Notifications" />

          {/* Profile */}
          <div className="position-relative" ref={profileRef}>
            <PersonCircle
              size={24}
              className="cursor-pointer"
              onClick={() => setShowDropdown((prev) => !prev)}
            />
            {showDropdown && (
              <div
                className="position-absolute end-0 mt-2 p-2 bg-white border border-light shadow rounded-3"
                style={{ minWidth: '200px', zIndex: 9999 }}
              >
                <button
                  className="d-flex align-items-center justify-between w-100 btn btn-light text-start px-3 py-2 rounded-2"
                  onClick={() => {
                    alert('Logging out...');
                    setShowDropdown(false);
                  }}
                >
                  <span className="fw-semibold text-danger">Log out</span>
                  <HiOutlineArrowRight className="text-danger fs-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Navbar>
  );
};

export default Topbar;
