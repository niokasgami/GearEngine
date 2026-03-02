
type ClassMethod<T extends NewableFunction, M extends keyof T['prototype']> = (
    this: T['prototype'],
    ...args: Parameters<T['prototype'][M]>
) => ReturnType<T['prototype'][M]>;
/**
 *  @static
 *  @remarks This method was taken from the rpg paper maker game engine under the permission from Wano
 *  @author Wano
 *  @usage This function is used to inject/overwrite original class methods and variables.
 *  @experimental This function is experimental and has yet to be thoroughly tested.
 *  @param classObject The class or newable function that you want to inject/overwrite a variable/method into.
 *  @param prototypeName The variable/method name you want to overwrite/inject code into.
 *  @param prototype The new variable/method you want to inject/overwrite.
 *  @param staticType Sets rather this is a static method/variable or a non static method/variable (NOTE: Both a static and non static variable/method can exist at the same time with the same name.) (DEFAULT: false)
 *  @param overwrite (METHODS ONLY) Should call original method's code or overwrite original method. (DEFAULT: false)
 *  @param loadBefore (METHODS ONLY) Should original method's code be executed before or after your code (NOTE: This is obviously disabled if param overwrite is set to true.) (DEFAULT: true)
 */
export function Inject<
T extends NewableFunction,
    M extends keyof T,
    LT extends keyof T['prototype'],
    CXT = ClassMethod<T, LT>,
    TR = string,
    LM = NewableFunction,
>(
    classObject: T,
    prototypeName: LT | TR | M,
    prototype: CXT | T[M] | LM,
    staticType: boolean = false,
    overwrite: boolean = false,
    loadOriginalBefore: boolean = true,
) {
  const TheAnyPrototype: any = prototype; //force any type, system will not accept otherwise!
  if (!staticType) {
    const classPrototype = classObject.prototype[prototypeName];
    if (classPrototype instanceof Function) {
      if (overwrite) {
        classObject.prototype[prototypeName] = function (...args) {
          this.super = (...arggs) => {
            classPrototype.call(this, ...arggs);
          };
          return TheAnyPrototype.call(this, ...args);
        };
      } else if (loadOriginalBefore) {
        classObject.prototype[prototypeName] = function (...args) {
          const result = classPrototype.call(this, ...args);
          this.super = (...arggs) => {
            classPrototype.call(this, ...arggs);
          };
          this.callResult = result;
          return TheAnyPrototype.call(this, ...args);
        };
      } else {
        classObject.prototype[prototypeName] = function (...args) {
          this.super = (...arggs) => {
            classPrototype.call(this, ...arggs);
          };
          TheAnyPrototype.call(this, ...args);
          return classPrototype.call(this, ...args);
        };
      }
    } else {
      classObject.prototype[prototypeName] = prototype;
    }
  } else {
    const classAnyObject: any = classObject; //force any type, system will not accept otherwise!
    const classMethod = classAnyObject[prototypeName];
    if (classMethod instanceof Function) {
      if (overwrite) {
        classAnyObject[prototypeName] = function (...args) {
          this.super = (...arggs) => {
            classMethod.call(this, ...arggs);
          };
          return TheAnyPrototype.call(this, ...args);
        };
      } else if (loadOriginalBefore) {
        classAnyObject[prototypeName] = function (...args) {
          const result = classMethod.call(this, ...args);
          this.super = (...arggs) => {
            classMethod.call(this, ...arggs);
          };
          this.callResult = result;
          return TheAnyPrototype.call(this, ...args);
        };
      } else {
        classAnyObject[prototypeName] = function (...args) {
          this.super = (...arggs) => {
            classMethod.call(this, ...arggs);
          };
          TheAnyPrototype.call(this, ...args);
          return classMethod.call(this, ...args);
        };
      }
    } else {
      classAnyObject[prototypeName] = prototype;
    }
  }
}
