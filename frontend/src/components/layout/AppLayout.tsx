import { Outlet, Link } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export function AppLayout() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1 }}
          >
            Autonomous Fleet Monitor
          </Typography>

          <Button
            color="inherit"
            component={Link}
            to="/fleet"
          >
            Fleet
          </Button>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ py: 3 }}>
        <Outlet />
      </Box>
    </>
  );
}