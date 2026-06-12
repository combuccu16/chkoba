// src/context/ColyseusContext.tsx
import React, { createContext, useContext, useState } from 'react';
import { Room } from 'colyseus.js';

const ColyseusContext = createContext<{
  room: Room | null;
  setRoom: (room: Room | null) => void;
} | undefined>(undefined);

export const ColyseusProvider = ({ children }: { children: React.ReactNode }) => {
  const [room, setRoom] = useState<Room | null>(null);

  return (
    <ColyseusContext.Provider value={{ room, setRoom }}>
      {children}
    </ColyseusContext.Provider>
  );
};

export const useColyseus = () => {
  const context = useContext(ColyseusContext);
  if (!context) throw new Error("useColyseus must be used within ColyseusProvider");
  return context;
};