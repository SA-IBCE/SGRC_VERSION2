"use client";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { purple } from "@mui/material/colors";
import { BorderColor } from "@mui/icons-material";

const SSOButton = styled(Button)(({ theme }) => ({
  color: theme.palette.getContrastText(purple[500]),
  width: "80%",
  backgroundColor: "#000000",
  "&:hover": {
    borderColor: "#FFFFFF",
    border: "0.1px solid",
    backgroundColor: "#000000",
  },
}));

export default SSOButton;
