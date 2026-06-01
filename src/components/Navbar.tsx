import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { styled } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { Link } from 'react-router-dom';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  border: '1px solid',
  borderColor: theme.palette.divider,
  padding: '8px 12px',
}));

interface ComponentProps {
  active: string;
}

function Navbar({ active }: ComponentProps) {
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const getButtonVariant = (buttonId: string) => {
    return active === buttonId ? "contained" : "text";
  };

  const getMenuItemStyle = (itemId: string) => {
    return {
      ...(active === itemId && {
        backgroundColor: '#1976d2',
        color: 'white',
      }),
      '&:hover': {
        backgroundColor: '#e3f2fd', 
        ...(active === itemId && {
          backgroundColor: '#1565c0', 
        }),
      },
    };
  };

  return (
    <AppBar
      position="static"
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        mt: '28px',
      }}
    >
      <Container maxWidth="xl">
        <StyledToolbar>
          <Typography variant="h6" sx={{ color: '#5d8aa8' }}>
            Машины с высоким клиренсом
          </Typography>
          
          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
            <Link to="/">
              <Button 
                variant={getButtonVariant("1")} 
                color="info" 
                size="medium"
              >
                Главная
              </Button>
            </Link>
            <Link to="/list">
              <Button 
                variant={getButtonVariant("2")} 
                color="info" 
                size="medium"
              >
                Список Машин
              </Button>
            </Link>
            <Link to="/chart">
              <Button 
                variant={getButtonVariant("3")} 
                color="info" 
                size="medium"
              >
                Диаграммы
              </Button>
            </Link>
            <Link to="/testing">
              <Button 
                variant={getButtonVariant("4")} 
                color="info" 
                size="medium"
              >
                Тестирование
              </Button>
            </Link>
          </Box>
          
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer anchor="top" open={open} onClose={toggleDrawer(false)}>
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                  }}
                >
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>
                <MenuList>
                  <Link to="/" style={{textDecoration: 'none'}}>
                    <MenuItem 
                      onClick={toggleDrawer(false)}
                      sx={getMenuItemStyle("1")}
                    >
                      Главная
                    </MenuItem>
                  </Link>
                  <Link to="/list" style={{textDecoration: 'none'}}>
                    <MenuItem 
                      onClick={toggleDrawer(false)}
                      sx={getMenuItemStyle("2")}
                    >
                      Список Машин
                    </MenuItem>
                  </Link>
                  <Link to="/chart" style={{textDecoration: 'none'}}>
                    <MenuItem 
                      onClick={toggleDrawer(false)}
                      sx={getMenuItemStyle("3")}
                    >
                      Диаграммы
                    </MenuItem>
                  </Link>
                  <Link to="/testing" style={{textDecoration: 'none'}}>
                    <MenuItem 
                      onClick={toggleDrawer(false)}
                      sx={getMenuItemStyle("4")}
                    >
                      Тестирование
                    </MenuItem>
                  </Link>
                </MenuList>
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;