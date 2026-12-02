import { d2cEspressoCase } from './d2cCase';
import { localBakeryCase } from './localBusinessCase';
import { saasRelayDeskCase } from './saasCase';
import { creatorFieldnoteCase } from './creatorCase';
import type { UgcContentPack } from '../../types/ugc';

export const BUILT_IN_TEST_CASES: UgcContentPack[] = [
  d2cEspressoCase,
  localBakeryCase,
  saasRelayDeskCase,
  creatorFieldnoteCase,
];
