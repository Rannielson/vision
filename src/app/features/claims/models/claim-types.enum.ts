export enum ClaimType {
    COLLISION = 'COLLISION',
    THEFT = 'THEFT',
    THEFT_PARTIAL = 'THEFT_PARTIAL',
    FIRE = 'FIRE',
    GLASS = 'GLASS',
    THIRD_PARTY = 'THIRD_PARTY',
    ASSISTANCE = 'ASSISTANCE'
}

export const ClaimTypeLabels: Record<ClaimType, string> = {
    [ClaimType.COLLISION]: 'Colisão',
    [ClaimType.THEFT]: 'Roubo',
    [ClaimType.THEFT_PARTIAL]: 'Furto Parcial',
    [ClaimType.FIRE]: 'Incêndio',
    [ClaimType.GLASS]: 'Vidros',
    [ClaimType.THIRD_PARTY]: 'Terceiros',
    [ClaimType.ASSISTANCE]: 'Assistência 24h'
};
