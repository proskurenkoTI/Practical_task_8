import cars from "../table";
import { DataGrid, GridRowsProp, GridColDef } from "@mui/x-data-grid";
import { ruRU } from '@mui/x-data-grid/locales';
import Container from '@mui/material/Container';

function CarsGrid() {
  const rows: GridRowsProp = cars;
  
  const columns: GridColDef[] = [
    { field: 'Название', headerName: 'Название' },
    { field: 'Тип двигателя' },
    { field: 'Объем двигателя (л)' },
    { field: 'Мощность (л.с.)' },
    { field: 'Страна производства' },
    { field: 'Год производства' },
    { field: 'Клиренс (мм)' },
  ];

  return (
    <Container maxWidth="lg" sx={{height: '700px', mt: '20px'}}>
        <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar={true}
        />
    </Container>
   );
}

export default CarsGrid;