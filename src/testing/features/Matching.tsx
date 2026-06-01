import { Grid, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { tTasks } from "../quizData";
import SortableList from './SortableList';

interface ComponentProps {
  index: number;
  tasks: tTasks;
}

function Matching({ index, tasks }: ComponentProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={6}>
        <List>
          {tasks.map((item, idx) => (
            <ListItem key={idx}>
              <ListItemButton
                sx={{
                  border: '1px solid gray',
                  borderRadius: '5px',
                  textAlign: 'right',
                }}
              >
                <ListItemText primary={item.question} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Grid>
      <Grid size={6}>
        <SortableList index={index} />
      </Grid>
    </Grid>
  );
}

export default Matching;