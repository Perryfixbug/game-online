"use client";
import { Circle, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const Canvas = () => {
  const boxSize = 50;
  const winCondition = 5;
  const [grideSize, setGridSize] = useState({ rows: 0, cols: 0 });
  const [clickedBoxes, setClickedBoxes] = useState<Map<string, string>>(
    new Map()
  );
  const [turn, setTurn] = useState("X");
  const [win, setWin] = useState("");
  const [clear, setClear] = useState(false);

  useEffect(() => {
    const cols = Math.floor(window.innerWidth*0.8 / boxSize);
    const rows = Math.floor(window.innerHeight / boxSize);
    setGridSize({ rows: rows, cols: cols });
  }, []);

  useEffect(() => {
    if (!win) return;
    const winnerDisplay = setTimeout(() => {
      toast.success(`${win} win!`);
    }, 0);
    const clearBoard = setTimeout(() => {
      setClickedBoxes(new Map());
      setWin("");
    }, 1000);
    return () => {
      clearTimeout(winnerDisplay);
      clearTimeout(clearBoard);
    };
  }, [win]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const id = target.id;
    if (clickedBoxes.has(id)) return;
    const newMap = new Map(clickedBoxes);
    newMap.set(id, turn);
    setClickedBoxes(newMap);
    const winner = checkWin(id, turn, newMap);
    if (winner) setWin(winner);
    setTurn(turn == "X" ? "O" : "X");
  };

  function checkWin(postion: string, type: string, map: Map<string, string>) {
    const [x, y] = postion.split("-").map(Number);
    //Ngang
    let count = 0;
    for (let i = -winCondition; i <= winCondition; i++) {
      if (map.get(`${x}-${y + i}`) === type) count++;
      else count = 0;
      if (count == winCondition) {
        return type;
      }
    }
    //Doc
    count = 0;
    for (let i = -winCondition; i <= winCondition; i++) {
      if (map.get(`${x + i}-${y}`) === type) count++;
      else count = 0;
      if (count == winCondition) {
        return type;
      }
    }
    //Cheo trai
    for (let i = -winCondition; i <= winCondition; i++) {
      if (map.get(`${x + i}-${y + i}`) === type) count++;
      else count = 0;
      if (count == winCondition) {
        return type;
      }
    }
    //Cheo phai
    for (let i = -winCondition; i <= winCondition; i++) {
      if (map.get(`${x + i}-${y - i}`) === type) count++;
      else count = 0;
      if (count == winCondition) {
        return type;
      }
    }
    return "";
  }

  const boxes = [];
  for (let i = 0; i < grideSize.rows; i++) {
    for (let j = 0; j < grideSize.cols; j++) {
      const clickedType = clickedBoxes.get(`${i}-${j}`);
      boxes.push(
        <div
          key={`${i}-${j}`}
          id={`${i}-${j}`}
          className={
            " border-2 box-border flex justify-center items-center cursor-pointer hover:scale-105 rounded-sm"
          }
          style={{
            width: boxSize,
            height: boxSize,
          }}
          onClick={handleClick}
        >
          <div className="">
            {clickedType ? (
              clickedType == "X" ? (
                <X color="red" />
              ) : (
                <Circle color="var(--color-blue-500)" />
              )
            ) : (
              ""
            )}
          </div>
        </div>
      );
    }
  }

  return (
    <div
      className="container w-fit h-fit"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${grideSize.cols}, ${boxSize}px)`,
        gap: 0.5,
      }}
    >
      {boxes}
    </div>
  );
};

export default Canvas;
