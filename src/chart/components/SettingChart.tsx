import * as React from "react";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";

export type tSeries = {
  "Максимальная высота": boolean;
  "Средняя высота": boolean;
  "Минимальная высота": boolean;
};

type CheckboxProps = {
  series: tSeries;
  setSeries: React.Dispatch<
    React.SetStateAction<tSeries>
  >;
  isBar: boolean;
  setIsBar: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

function SettingChart({series, setSeries, isBar, setIsBar,}: CheckboxProps) {
  const handleCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSeries({
      ...series,
      [event.target.name]: event.target.checked,
    });
  };

  const handleRadioChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setIsBar(event.target.value === "bar");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",   
        alignItems: "center",
        gap: "50px",
        marginTop: "20px",
      }}
    >
      <FormControl>
        <FormLabel>
          Тип диаграммы:
        </FormLabel>
        <RadioGroup
          value={isBar ? "bar" : "line"}
          onChange={handleRadioChange}
        >
          <FormControlLabel
            value="bar"
            control={<Radio />}
            label="Гистограмма"
          />
          <FormControlLabel
            value="line"
            control={<Radio />}
            label="Линейная"
          />
        </RadioGroup>
      </FormControl>
      <FormControl>
        <FormLabel>
          На диаграмме показать:
        </FormLabel>
        <FormControlLabel
          control={
            <Checkbox
              checked={series["Максимальная высота"]}
              onChange={handleCheckboxChange}
              name="Максимальная высота"
            />
          }
          label="максимальный клиренс"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={series["Средняя высота"]}
              onChange={handleCheckboxChange}
              name="Средняя высота"
            />
          }
          label="средний клиренс"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={series["Минимальная высота"]}
              onChange={handleCheckboxChange}
              name="Минимальная высота"
            />
          }
          label="минимальный клиренс"
        />
      </FormControl>
    </div>
  );
}

export default SettingChart;