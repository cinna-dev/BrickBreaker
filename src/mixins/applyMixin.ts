export type Constructor<T> = new(...args: any[]) => T;

function applyMixins<Base extends Constructor<any>, Extend extends Constructor<any>
>(derivedCtor: Base, ...constructors: Extend[]): void {
  constructors.forEach((baseCtor) => {
    Object.getOwnPropertyNames(baseCtor.prototype).forEach((name) => {
      Object.defineProperty(
        derivedCtor.prototype,
        name,
        Object.getOwnPropertyDescriptor(baseCtor.prototype, name)
          || Object.create(null),
      );
    });
  });
}

// function applyMixins<Base extends Constructor<any>, Extend extends Constructor<any>
// >(derivedCtor: Base, ...constructors: Extend[]): void {
//   constructors.forEach((baseCtor) => {
//     Object.getOwnPropertyNames(baseCtor.prototype).forEach((name) => {
//       Object.defineProperty(
//         derivedCtor.prototype,
//         name,
//         Object.getOwnPropertyDescriptor(baseCtor.prototype, name)
//           || Object.create(null),
//       );
//     });
//   });
// }

// function applyMixins(derivedCtor: any, constructors: any[]): void {
//   constructors.forEach((baseCtor) => {
//     Object.getOwnPropertyNames(baseCtor.prototype).forEach((name) => {
//       Object.defineProperty(
//         derivedCtor.prototype,
//         name,
//         Object.getOwnPropertyDescriptor(baseCtor.prototype, name)
//           || Object.create(null),
//       );
//     });
//   });
// }

export default applyMixins;
