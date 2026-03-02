import {Inject} from "../Inject";


export function extend(classObject: any) {
  return function (target: any, context: ClassMethodDecoratorContext | ClassFieldDecoratorContext) {
    if (context.kind === "field") {
      // For fields, return an initializer and inject separately
      Inject(classObject, context.name, target, context.static);
      return function(this: any, initialValue: any) {
        // This runs on instance creation, sets the initial value
        this[context.name] = initialValue;
        return initialValue;
      };
    } else {
      Inject(classObject, context.name, target, context.static);
    }
  };
}
