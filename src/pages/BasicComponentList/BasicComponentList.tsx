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
        bgcolor: "lightgray",
        p: 2,
        mb: 1,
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

  const newItem = () => {
    const trimmedTitle = textFieldValue.trim();

    if (!trimmedTitle) {
      alert("Por favor, insira um título válido.");
      return;
    }

    const newItem: BasicItemProps = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
    };

    setItems([...items, newItem]);
    setTextFieldValue("");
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
        bgcolor: "#32f019",
        p: 2,
        borderRadius: 1,
        width: "100%",
        maxWidth: 600,
        margin: "0 auto",
      }}
    >
      <TextField
        label="Title"
        value={textFieldValue}
        onChange={(e) => setTextFieldValue(e.target.value)}
      />
      <Button variant="contained" onClick={newItem}>
        Novo item
      </Button>
      <List sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 2 }}>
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
  );
};
