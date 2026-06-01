import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';

const FooterWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  marginTop: 'auto',
  padding: theme.spacing(4, 0),
  borderTop: `1px solid ${theme.palette.divider}`,
}));

function Footer() {
  return (
    <FooterWrapper>
      <Container maxWidth="xl">
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 4
        }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 0.5,
            textAlign: 'left'
          }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Проскуренко Тимофей Ильич 
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Группа: Б9123-09.03.04
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Преподаватель: Озерова Галина Павловна
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none' }}>
              О проекте
            </Link>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none' }}>
              Контакты
            </Link>
          </Box>
        </Box>
        
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="caption" sx={{ color: 'text.secondary', textAlign: 'center', display: 'block' }}>
          {new Date().getFullYear()} Машины с высоким клиренсом
        </Typography>
      </Container>
    </FooterWrapper>
  );
}

export default Footer;