import type { Constructor } from '../types';

function Component(target: Constructor) {
  const newTarget = target;

  newTarget.prototype.id = 100;
}

function DecoratorFabric(options: { id: string }) {
  return (target: Constructor) => {
    const newTarget = target;

    newTarget.elementId = options.id;
  };
}
