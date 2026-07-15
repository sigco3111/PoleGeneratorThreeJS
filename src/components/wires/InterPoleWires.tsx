import React, { useMemo } from 'react';
import { SingleWire } from './SingleWire';
import { ClosestDoubleWire } from './ClosestDoubleWire';
import { PoleData, PoleSockets } from '../../types';

export interface InterPoleWiresProps {
  poles: PoleData[];
  socketMapRef: React.RefObject<Map<string, PoleSockets>>;
  cableRadius: number;
  interPoleSag: number;
}

export function InterPoleWires({ poles, socketMapRef, cableRadius, interPoleSag }: InterPoleWiresProps) {
  const connections = useMemo(() => {
    const list: Array<{ fromId: string; toId: string }> = [];
    poles.forEach((pole) => {
      if (pole.connectedPoleId) {
        const targetExists = poles.some((p) => p.id === pole.connectedPoleId);
        if (targetExists) {
          list.push({ fromId: pole.id, toId: pole.connectedPoleId });
        }
      }
    });
    return list;
  }, [poles]);

  return (
    <group>
      {connections.map((conn, idx) => (
        <group key={`${conn.fromId}-${conn.toId}-${idx}`}>
          {/* Single connection socket to single connection socket wires (2 wires) */}
          <SingleWire 
            fromId={conn.fromId} 
            toId={conn.toId} 
            socketType="single" 
            socketMapRef={socketMapRef} 
            cableRadius={cableRadius} 
            interPoleSag={interPoleSag} 
          />
          <SingleWire 
            fromId={conn.fromId} 
            toId={conn.toId} 
            socketType="single_001" 
            socketMapRef={socketMapRef} 
            cableRadius={cableRadius} 
            interPoleSag={interPoleSag} 
          />

          {/* Dynamic shortest-path wire between doubleconnection.rightsocket or rightsocket.001 sockets */}
          <ClosestDoubleWire 
            fromId={conn.fromId} 
            toId={conn.toId} 
            socketMapRef={socketMapRef} 
            cableRadius={cableRadius} 
            interPoleSag={interPoleSag} 
            side="right"
          />

          {/* Dynamic shortest-path wire between doubleconnection.leftsocket or leftsocket.001 sockets */}
          <ClosestDoubleWire 
            fromId={conn.fromId} 
            toId={conn.toId} 
            socketMapRef={socketMapRef} 
            cableRadius={cableRadius} 
            interPoleSag={interPoleSag} 
            side="left"
          />

          {/* Dynamic shortest-path wire between Topmetal.socket or Topmetal.socket.001 sockets */}
          <ClosestDoubleWire 
            fromId={conn.fromId} 
            toId={conn.toId} 
            socketMapRef={socketMapRef} 
            cableRadius={cableRadius} 
            interPoleSag={interPoleSag} 
            side="top"
          />
        </group>
      ))}
    </group>
  );
}
