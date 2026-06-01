import { Box, Typography } from '@mui/material';
import SortableList from './SortableList';

interface SortingQuestionProps {
  index: number;
  title: string;
}

const SortingQuestion: React.FC<SortingQuestionProps> = ({ index, title }) => {
  return (
    <Box sx={{ mt: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom>{title}</Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Перетащите элементы в правильном порядке:
      </Typography>
      <SortableList index={index} />
    </Box>
  );
};

export default SortingQuestion;