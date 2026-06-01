import React from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { mainContent } from '../../data/carData';

function Content() {
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          gap: 4,
        }}
      >
        {/* Левая колонка */}
        <Box sx={{ flex: 3, minWidth: 0 }}>
          
          {/* Верхний блок */}
          <Box
            sx={{
              border: '2px solid black',
              p: 2,
              mb: 4,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                textAlign: 'center',
                mb: 3,
              }}
            >
              {mainContent.leftTop.title}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                gap: 3,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ textAlign: 'justify' }}
                >
                  {mainContent.leftTop.description[0]}
                </Typography>
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ textAlign: 'justify' }}
                >
                  {mainContent.leftTop.description[1]}
                </Typography>

                <Button
                  variant="contained"
                  size="small"
                  sx={{ mt: 2 }}
                >
                  Подробнее &gt;&gt;
                </Button>
              </Box>

              <Box
                sx={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={mainContent.leftTop.img}
                  alt={mainContent.leftTop.title}
                  style={{
                    width: '100%',
                    height: 'auto',
                    objectFit: 'contain',
                    borderRadius: '4px',
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Нижний блок */}
          <Box
            sx={{
              border: '2px solid black',
              p: 2,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                textAlign: 'center',
                mb: 3,
              }}
            >
              {mainContent.leftBottom.title}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                gap: 3,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ textAlign: 'justify' }}
                >
                  {mainContent.leftBottom.description[0]}
                </Typography>
              </Box>

              <Box
                sx={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={mainContent.leftBottom.img}
                  alt={mainContent.leftBottom.title}
                  style={{
                    width: '100%',
                    height: 'auto',
                    objectFit: 'contain',
                    borderRadius: '4px',
                  }}
                />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ textAlign: 'justify' }}
                >
                  {mainContent.leftBottom.description[1]}
                </Typography>

                <Button
                  variant="contained"
                  size="small"
                  sx={{ mt: 2 }}
                >
                  Подробнее &gt;&gt;
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Правая колонка */}
        <Box
          sx={{
            flex: 1,
            minWidth: { xs: '100%', lg: '320px' },
            borderLeft: { lg: '2px solid black' },
            pl: { lg: 3 },
          }}
        >
          {mainContent.rightItems.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
                mb: 3,
                pb: 3,
                borderBottom: '1px solid #ddd',
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6">
                  {item.title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    mt: 1,
                    textAlign: 'justify',
                  }}
                >
                  {item.description}
                </Typography>

                <Button
                  variant="contained"
                  size="small"
                  sx={{ mt: 2 }}
                >
                  Подробнее &gt;&gt;
                </Button>
              </Box>

              <Box
                sx={{
                  width: { xs: '100%', sm: '160px' },
                  minWidth: { sm: '160px' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '4px',
                  p: 1,
                }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '120px',
                    objectFit: 'contain',
                  }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
}

export default Content;