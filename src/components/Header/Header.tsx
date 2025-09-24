import { AppBar, Toolbar, Typography, IconButton, Tooltip } from '@mui/material';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import DarkModeIcon from '@mui/icons-material/DarkMode';

export default function Header() {
  return (
    <AppBar position="static" color="primary" elevation={1}>
      <Toolbar>
        <Inventory2Icon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          InvenTree Scanner
        </Typography>

        <Tooltip title="History">
          <IconButton color="inherit" aria-label="history">
            <HistoryIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="Settings">
          <IconButton color="inherit" aria-label="settings">
            <SettingsIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="Toggle Dark Mode">
          <IconButton color="inherit" aria-label="toggle dark mode">
            <DarkModeIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}