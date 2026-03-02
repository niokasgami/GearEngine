import {Inject} from "../Inject";


export function overwrite(classObject: any){
  return function (target: any, context: ClassMethodDecoratorContext) {
    Inject(classObject, context.name, target, context.static, true);
  };
}
