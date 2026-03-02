

export interface PatchContext {
  super: (...args: any[]) => any;
  callResult: any;
}
export type Patched<T> = T & PatchContext;
