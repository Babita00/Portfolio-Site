import type { ProjectStack, StackLayer } from '../types/project';

/** Display order of stack layers. */
export const stackLayers: readonly StackLayer[] = ['Frontend', 'Backend', 'Database', 'AI & media', 'Infrastructure & tools'];

/** Present layers of a stack in display order, optionally limited to the first `limit` layers. */
export function stackEntries(stack: ProjectStack, limit: number = stackLayers.length): Array<[StackLayer, string[]]> {
  return stackLayers.slice(0, limit).flatMap((layer) => {
    const items = stack[layer];
    return items && items.length > 0 ? [[layer, items] as [StackLayer, string[]]] : [];
  });
}

/** The lead technology of the frontend, backend and data layers: a stack small enough for a project tile. */
export function coreStack(stack: ProjectStack): string[] {
  return stackEntries(stack, 3).map(([, items]) => items[0]);
}
