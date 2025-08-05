import { FC, memo, useState, useEffect } from "react";
import styles from "./MapSearch.module.css";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { Button, CircularProgress } from "@mui/material";
import styled from "styled-components";
import { CommonStyled } from "src/styles/styled-common";
import axios from "axios";
import MainApi from "src/constants/addresses/apis/main.api";
import UserApi from "src/constants/addresses/apis/user.api";
import useHttp from "src/hooks/http.hook";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import { ButtonSearch } from "./styled";
import projectAction from "src/store/actions/User/ProjectAction";
import { IFilterHomeRequest } from "src/models/User/IFilterHome";

export interface ICompanyShort {
  title: string;
  uuid: string;
}

export interface IMapSearchProps {
  setIndex: (number) => void;
}

const MapSearch: FC<IMapSearchProps> = ({ setIndex }) => {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<readonly ICompanyShort[]>([]);
  const { request, loading } = useHttp();
  const [form, setForm] = useState<IFilterHomeRequest>({
    type_structure: "none",
    min_price: 0,
    max_price: 0,
    title_company: "",
  });

  const onChangeForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    if (!open) {
      setOptions([]);
    } else {
      (async () => {
        const response = await request(UserApi.builder_short_get_all, "POST");

        setOptions(response);
      })();
    }
  }, [open]);

  useEffect(() => {
    dispatch(
      projectAction.getSubjectFilter({
        type_structure: "none",
        min_price: 0,
        max_price: 700000000,
        title_company: "",
      })
    );
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIndex(-1);
    dispatch(projectAction.getSubjectFilter(form));
  };

  return (
    <>
      <form className={styles.container} onSubmit={handleSubmit}>
        <div className={styles.controls}>
          <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={typeHome}
            sx={{ width: 256 }}
            renderInput={(params) => (
              // @ts-ignore
              <TextField {...params} label="Тип недвижимости" />
            )}
            onChange={(e, item) => {
              onChangeForm({
                target: {
                  name: "type_structure",
                  value: item?.label,
                },
              });
            }}
          />
          <TextField
            type="number"
            variant="outlined"
            label="Минимальная цена"
            required
            InputProps={{ sx: { borderRadius: 0, width: 256 } }}
            name="min_price"
            onChange={onChangeForm}
          />
          <TextField
            type="number"
            variant="outlined"
            required
            label="Максимальная цена"
            InputProps={{ sx: { borderRadius: 0, width: 256 } }}
            name="max_price"
            onChange={onChangeForm}
          />
          <Autocomplete
            id="asynchronous"
            sx={{ width: 256 }}
            open={open}
            onOpen={() => {
              setOpen(true);
            }}
            onClose={() => {
              setOpen(false);
            }}
            isOptionEqualToValue={(option, value) =>
              option.title === value.title
            }
            getOptionLabel={(option) => option.title}
            options={options}
            loading={loading}
            renderInput={(params) => (
              // @ts-ignore
              <TextField
                {...params}
                label="Название компании"
                InputProps={{
                  ...params.InputProps,
                  sx: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
                  endAdornment: (
                    <>
                      {loading ? (
                        <CircularProgress color="inherit" size={20} />
                      ) : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
            onChange={(e, item) => {
              onChangeForm({
                target: {
                  name: "title_company",
                  value: item?.title,
                },
              });
            }}
          />
        </div>
        <div className={styles.controls}>
          <ButtonSearch type="submit">Найти</ButtonSearch>
        </div>
      </form>
    </>
  );
};

const typeHome = [
  { label: "Объекты", value: 0 },
  { label: "Квартиры", value: 1 },
];

export default memo(MapSearch);
