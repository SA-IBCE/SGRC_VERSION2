"use client";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { purple } from "@mui/material/colors";
import { BorderColor } from "@mui/icons-material";

const SymphoniaButton = styled(Button)(({ theme }) => ({
  color: theme.palette.getContrastText(purple[500]),
  width: "80%",
  backgroundColor: "#ff0099a8",
  "&:hover": {
    borderColor: "#000000",
    border: "0.1px solid",
    backgroundColor: "#ff0099dd",
  },
}));

export default SymphoniaButton;