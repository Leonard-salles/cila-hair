import { useState } from "react";

import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { LogOut } from "lucide-react";

import { useAuthentication } from "@/hooks/useAuthentication";
import Avatar from "@mui/material/Avatar";

export const UserMenu = ( ) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const { logout }  = useAuthentication()

  return (
    <div>
      <Button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        <Avatar 
          className="text-white"
          sx={{bgcolor: "#51322F"}}
        >
            CH
        </Avatar>
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
      >
        <MenuItem onClick={logout}>
            <span className="min-w-[50px] flex gap-3 text-lg font-medium text-[#51322F]">
                <LogOut />
                Sair
            </span>
        </MenuItem>
      </Menu>
    </div>
  );
}
