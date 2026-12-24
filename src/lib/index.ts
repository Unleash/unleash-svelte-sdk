export type {
	IConfig,
	IContext,
	IMutableContext,
	IStorageProvider,
	IToggle,
	IVariant
} from 'unleash-proxy-client';
export { InMemoryStorageProvider, LocalStorageProvider, UnleashClient } from 'unleash-proxy-client';

import { ContextStateSymbol } from './context.js';
import FlagProvider from './FlagProvider.svelte';
import useFlag from './useFlag.js';
import useFlagsStatus from './useFlagsStatus.js';
import useUnleashClient from './useUnleashClient.js';
import useUnleashContext from './useUnleashContext.js';
import useVariant from './useVariant.js';

export {
	ContextStateSymbol,
	FlagProvider,
	useFlag,
	useFlagsStatus,
	useUnleashClient,
	useUnleashContext,
	useVariant
};

export default FlagProvider;
