import { Inject } from "../Inject";

export function alias(classObject: any, when: "before" | "after" = "after") {
  return function (target: any, context: ClassMethodDecoratorContext) {
    Inject(classObject, context.name, target, context.static, false, when === "after");
  };
}
