import {alias, Patched} from "./utilities";
import {overwrite} from "./utilities";
import {extend} from "./utilities";

declare global {
  interface Scene_Title {
    myName: string;

    myNewMethod(): void;
  }
}

export class DummyPatch {

  @extend(Scene_Title)
  myName: string = "Dummy";

  @overwrite(Scene_Title)
  initialize(this: Patched<Scene_Title>) {
    console.log("called before patch");
    this.super();
    console.log(this.myName);
  }

  @alias(Scene_Title, "after")
  create(this: Patched<Scene_Title>) {
    /// inject stuff
  }
}
