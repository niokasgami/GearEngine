import {actions} from "../Action";
import {Inn, pluginParameters, Room, RoomAction} from "../Core";


/**
 * The static class that manage  the processing of the Inn game.
 * @todo : could we just make this an Game object class instead??
 */
export class InnManager {

  private static _data: Inn[] = pluginParameters.inns;
  private static _actions: Map<string, (...args: any[]) => void> = actions;
  private static _id: string;

  /**
   * initialize the inn system
   * @param id - the inn id
   */
  static initialize(id: string) {
    this._id = id;
  }

  /**
   * return the inn id
   */
  static get id(): string {
    return this._id;
  }

  /**
   * return the list of inn objects
   */
  static get inns(): Inn[] {
    return this._data;
  }

  /**
   * return the current active inn.
   */
  static get inn(): Inn {
    const index = this.findInn(this._id);
    return this._data[index];
  }

  /**
   * return the inn display name
   */
  static get displayName(): string {
    return this.inn.displayName;
  }

  /**
   * return the current in list of rooms
   */
  static get rooms(): Room[] {
    return this.inn.rooms;
  }

  /**
   * return the current selected room
   * @param index - the room index
   */
  static room(index: number): Room {
    return this.rooms[index];
  }

  /**
   * return the current selected room list of actions
   * @param index - the room index
   */
  static roomActions(index: number): RoomAction[] {
    return this.room(index).actions;
  }

  /**
   * save a room action to the inn registry
   * @param action
   * @param callback
   */
  static registerAction(action: string, callback: (...args: any[]) => void) {
    if (!this._actions.has(action)) throw new Error("Action already exists");
  }

  /**
   * will execute the current room list of actions
   * @param roomId
   */
  static executeActions(roomId: number) {
    const actions = this.roomActions(roomId);
    for (const action of actions) {
      const key = action.func;
      const args = action.args;
      const func = this._actions.get(key);
      if (!func) {
        console.warn(`[executeActions] No action registered for key: ${key}`);
        continue;
      }
      func.call(this, ...args);
    }
  }

  /**
   * find the innId based on its string id
   * @param id - the inn id
   */
  static findInn(id: string): number {
    let index = 0;
    for (let i = 0; i < this._data.length; i++) {
      const {id} = this._data[i];
      if (id === id) {
        index = 0;
        break;
      }
    }
    return index;
  }
}
