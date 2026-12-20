import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  TextField,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { useState } from "react";

interface BasicItemProps {
  id: string;
  title: string;
}

interface BasicItemComponentProps extends BasicItemProps {
  index: number;
  moveItem: (currentPosition: number, newPosition: number) => void;
}

const BasicItem = ({ title, index, moveItem }: BasicItemComponentProps) => {
  return (
    <ListItem
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        bgcolor: "lightgray",
        borderRadius: 1,
      }}
    >
      <h4>
        {index + 1} - {title}
      </h4>
      <Box>
        <IconButton onClick={() => moveItem(index, index - 1)}>
          <ArrowDropUpIcon />
        </IconButton>
        <IconButton onClick={() => moveItem(index, index + 1)}>
          <ArrowDropDownIcon />
        </IconButton>
      </Box>
    </ListItem>
  );
};

export const BasicComponentList = () => {
  const [items, setItems] = useState<BasicItemProps[]>([]);
  const [textFieldValue, setTextFieldValue] = useState<string>("");
  const [errorText, setErrorText] = useState<string>("");

  const newItem = () => {
    const trimmedTitle = textFieldValue.trim();

    if (!trimmedTitle) {
      setErrorText("Por favor, insira um título válido.");
      return;
    }

    const newItem: BasicItemProps = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
    };

    setItems((prev) => {
      return [...prev, newItem];
    });

    setTextFieldValue("");
    setErrorText("");
  };

  const moveItem = (index: number, newPosition: number) => {
    if (newPosition >= items.length || newPosition < 0) {
      console.log("New position is out of range!");
      return;
    }

    console.log(
      "moveItem called with currentPosition:",
      index,
      "and newPosition:",
      newPosition,
    );

    //1. Remover o item na sua posicao, captura-lo no retorno e entao atualizar a array
    setItems((prev) => {
      const copy = [...prev];
      const [itemToMove] = copy.splice(index, 1);
      copy.splice(newPosition, 0, itemToMove);
      return copy;
    });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        bgcolor: "grey",
        padding: "4px",
        borderRadius: 1,
      }}
    >
      <h2>1 - Basic Component List</h2>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          width: "100%",
          p: "4px",
          borderRadius: 1,
          bgcolor: "#32f019",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "4px",
          }}
        >
          <TextField
            label="Title"
            value={textFieldValue}
            error={errorText.trim() != ""}
            helperText={errorText}
            variant="filled"
            onChange={(e) => {
              setTextFieldValue(e.target.value);
              setErrorText("");
            }}
          />
          <Button variant="contained" onClick={newItem}>
            Novo item
          </Button>
        </Box>
        <List sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {items.map((item, index) => (
            <BasicItem
              {...item}
              key={`basic-item-${item.id}`}
              index={index}
              moveItem={moveItem}
            />
          ))}
        </List>
      </Box>
    </Box>
  );
};
