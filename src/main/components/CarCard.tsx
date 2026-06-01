import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

const StyledTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textAlign: 'justify',
  marginBottom: theme.spacing(1)
}));

interface CarProps {
  car: {
    img: string;
    title: string;
    description: string[];
  };
  index: number;
}

function BuildCard({ car, index }: CarProps) {
  const reverse = index % 2 === 0;
  
  return (
    <Card sx={{ 
      display: 'flex', 
      flexDirection: { xs: 'column', md: reverse ? 'row' : 'row-reverse' },
      height: '100%',
      mb: 4
    }}>
      <CardMedia
        component="img"
        alt={car.title}
        image={car.img}
        sx={{ 
          width: { xs: '100%', md: '50%' },
          height: { xs: '400px', md: 'auto' },
          objectFit: 'cover'
        }}
      />
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        width: { xs: '100%', md: '50%' }
      }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h5" component="div">
            {car.title}
          </Typography>
          {car.description.map((text, idx) => (
            <StyledTypography key={idx} variant="body2">
              {text}
            </StyledTypography>
          ))}
        </CardContent>
        <CardActions sx={{ 
          p: 2,
          justifyContent: { xs: 'flex-start', md: reverse ? 'flex-end' : 'flex-start' },
        }}>
          <Button size="small">Подробнее</Button>
        </CardActions>
      </Box>
    </Card>
  );
}

export default BuildCard;