import { DataGrid, GridRowsProp, GridColDef } from "@mui/x-data-grid";
import { ruRU } from "@mui/x-data-grid/locales";
import Container from "@mui/material/Container";
import { tGroup } from "../groupdata";

type Props = {
  data: tGroup;
};

function GroupGrid({ data }: Props) {
  const rows: GridRowsProp = data;

  const columns: GridColDef[] = [
    { field: "Группа", headerName: "Группа", flex: 1 },
    { field: "Минимальная высота", headerName: "Минимальный клиренс (мм)", flex: 1 },
    { field: "Максимальная высота", headerName: "Максимальный клиренс (мм)", flex: 1 },
    { field: "Средняя высота", headerName: "Средний клиренс (мм)", flex: 1 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: "700px", mt: "20px" }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar={false}
      />
    </Container>
  );
}

export default GroupGrid;