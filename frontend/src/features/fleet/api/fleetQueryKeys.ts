export const fleetQueryKeys = {
  all: ['vehicles'] as const,

  lists: () =>
    [...fleetQueryKeys.all, 'list'] as const,

  details: () =>
    [...fleetQueryKeys.all, 'detail'] as const,

  detail: (vehicleId: string) =>
    [...fleetQueryKeys.details(), vehicleId] as const
};