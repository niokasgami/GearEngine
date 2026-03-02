import {FindPlugin} from "./utilities";


export const Aliases: Record<string, any> = {};

export const  pluginParameters = FindPlugin<InnParameters>();

export interface InnParameters {
  inns: Inn[];
}

export interface Inn {
  displayName: string;
  id: string;
  rooms: Room[];
}

export interface Room {
  name: string;
  price: number;
  description: string;
  actions:  RoomAction[]
}

export interface RoomAction {
  func: string;
  args: string[];
}
