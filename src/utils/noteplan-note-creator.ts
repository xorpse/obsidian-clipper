import browser from './browser-polyfill';
import { Template } from '../types/types';
import { copyToClipboard } from './clipboard-utils';

function openNoteplanUrl(url: string): void {
	browser.runtime.sendMessage({
		action: "openObsidianUrl",
		url: url
	}).catch((error) => {
		console.error('Error opening Noteplan URL via background script:', error);
		window.open(url, '_blank');
	});
}

function mapBehavior(behavior: Template['behavior']): string {
	switch (behavior) {
		case 'create': return 'create';
		case 'append-specific': return 'append';
		case 'prepend-specific': return 'prepend';
		case 'append-daily': return 'append-daily';
		case 'prepend-daily': return 'prepend-daily';
		case 'overwrite': return 'overwrite';
		default: return 'create';
	}
}

export async function saveToNoteplan(
	fileContent: string,
	noteName: string,
	path: string,
	behavior: Template['behavior'],
): Promise<void> {
	const success = await copyToClipboard(fileContent);

	if (!success) {
		console.error('Failed to copy content to clipboard for Noteplan');
		throw new Error('Failed to copy content to clipboard. Noteplan integration requires clipboard access.');
	}

	const mappedBehavior = mapBehavior(behavior);
	const noteplanUrl = `noteplan://x-callback-url/runPlugin?pluginID=np.web-clipper&command=${encodeURIComponent('Clip from clipboard')}&arg0=${encodeURIComponent(mappedBehavior)}&arg1=${encodeURIComponent(noteName)}&arg2=${encodeURIComponent(path)}`;

	console.log('Noteplan URL:', noteplanUrl);
	openNoteplanUrl(noteplanUrl);
}
