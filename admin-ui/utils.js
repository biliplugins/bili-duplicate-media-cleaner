import apiFetch from '@wordpress/api-fetch';
import { __ } from '@wordpress/i18n';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';

// Settings (single `bilimd_settings` option).
// Initial values are localized into `window.bilimd.settings`; this mutation
// persists the whole form whenever the shared form in index.js goes dirty.

export function useSaveSettings() {
	return useMutation( {
		mutationFn: ( changes ) =>
			apiFetch( {
				path: '/bili-duplicate-media-cleaner/v1/settings',
				method: 'POST',
				data: changes,
			} ),
		onSuccess: () =>
			toast.success(
				__( 'Settings saved.', 'bili-duplicate-media-cleaner' )
			),
		onError: () => {
			toast.error(
				__( 'Failed to save settings.', 'bili-duplicate-media-cleaner' )
			);
		},
	} );
}

export function useIndexingStatus() {
	const { data, isFetching, refetch } = useQuery( {
		queryKey: [ 'indexingStatus' ],
		queryFn: async () => {
			try {
				return await apiFetch( {
					path: '/bili-duplicate-media-cleaner/v1/indexing/status',
					method: 'POST',
				} );
			} catch ( error ) {
				toast.error(
					__(
						'Failed to fetch status',
						'bili-duplicate-media-cleaner'
					)
				);
				throw error;
			}
		},
		refetchInterval: 10000,
	} );

	const { mutate: startIndexing, isPending: isStarting } = useMutation( {
		mutationFn: () =>
			apiFetch( {
				path: '/bili-duplicate-media-cleaner/v1/indexing/start',
				method: 'POST',
			} ),
		onSuccess: () => refetch(),
		onError: () =>
			toast.error(
				__(
					'Failed to start scanning.',
					'bili-duplicate-media-cleaner'
				)
			),
	} );

	const { mutate: startRemoveDuplicates, isPending: isStartingRemoval } =
		useMutation( {
			mutationFn: () =>
				apiFetch( {
					path: '/bili-duplicate-media-cleaner/v1/duplicates/remove-all',
					method: 'POST',
				} ),
			onSuccess: () => refetch(),
			onError: () =>
				toast.error(
					__(
						'Failed to remove duplicates.',
						'bili-duplicate-media-cleaner'
					)
				),
		} );

	return {
		data,
		isFetching,
		refetch,
		startIndexing,
		isStarting,
		startRemoveDuplicates,
		isRemovingDuplicates:
			isStartingRemoval || ( data?.duplicates_in_queue ?? 0 ) > 0,
	};
}
