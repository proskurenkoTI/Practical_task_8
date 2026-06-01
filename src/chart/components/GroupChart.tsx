import SettingChart from "./SettingChart";
import { tGroup } from "../groupdata";
import { BarChart } from "@mui/x-charts/BarChart";
import { LineChart } from "@mui/x-charts/LineChart";
import Container from "@mui/material/Container";
import { useMediaQuery } from "@mui/material";
import * as React from "react";

type Props = {
  data: tGroup;
};

function GroupChart({ data }: Props) {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  
  const [series, setSeries] = React.useState({
    "Максимальная высота": true,
    "Средняя высота": false,
    "Минимальная высота": false,
  });
  const [isBar, setIsBar] = React.useState(true);
  
  const isOneSeries = Object.values(series).filter(Boolean).length === 1;
  
  const barSeries = Object.entries(series)
    .filter(([, isVisible]) => isVisible)
    .map(([key]) => ({
      dataKey: key,
      label: key === "Максимальная высота" ? "Максимальный клиренс" :
             key === "Средняя высота" ? "Средний клиренс" :
             "Минимальный клиренс",
      barLabel: isOneSeries && isDesktop ? ("value" as const) : undefined,
    }));
  
  const lineSeries = Object.entries(series)
    .filter(([, isVisible]) => isVisible)
    .map(([key]) => ({
      dataKey: key,
      label: key === "Максимальная высота" ? "Максимальный клиренс" :
             key === "Средняя высота" ? "Средний клиренс" :
             "Минимальный клиренс",
    }));

  const chartSetting = {
    yAxis: [
      {
        label: "Клиренс (мм)",
      },
    ],
    height: 400,
  };
  
  return (
    <Container maxWidth="lg">
      {isBar ? (
        <BarChart
          dataset={data}
          xAxis={[
            {
              scaleType: "band",
              dataKey: "Группа",
            },
          ]}
          series={barSeries}
          slotProps={{
            legend: {
              position: {
                vertical: "bottom",
                horizontal: "center",
              },
            },
          }}
          {...chartSetting}
        />
      ) : (
        <LineChart
          dataset={data}
          xAxis={[
            {
              scaleType: "band",
              dataKey: "Группа",
            },
          ]}
          series={lineSeries}
          slotProps={{
            legend: {
              position: {
                vertical: "bottom",
                horizontal: "center",
              },
            },
          }}
          {...chartSetting}
        />
      )}
      <SettingChart
        series={series}
        setSeries={setSeries}
        isBar={isBar}
        setIsBar={setIsBar}
      />
    </Container>
  );
}

export default GroupChart;