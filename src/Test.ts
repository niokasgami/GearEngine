// TS5 new style — no descriptor, different signature
function overwrite(classObject: any) {
  return function (target: any, context: ClassMethodDecoratorContext) {
    console.log(`[overwrite] patching ${String(context.name)}, isStatic: ${context.static}`);
    // context.static gives you static detection for free too!
  };
}

interface PatchContext {
  super: (...args: any[]) => any;
  callResult: any;
}
type Patched<T> = T & PatchContext;

export class GameMapPatch {
  @overwrite(Game_Map)
  create(this: Patched<Game_Map>) {
    this.super();
  }
}
