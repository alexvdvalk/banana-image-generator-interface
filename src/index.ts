import { defineInterface } from '@directus/extensions-sdk';
import InterfaceComponent from './interface.vue';

export default defineInterface({
	id: 'banana-image-generator',
	name: 'Banana Image Generator',
	icon: 'image',
	description: 'Generate images using Nano Banana and save them to Directus.',
	types: ['uuid'],
	localTypes: ['file'],
	group: 'relational',
	relational: true,
	component: InterfaceComponent,
	options: [
		{
			field: 'geminiApiKey',
			name: 'Gemini API Key',
			type: 'string',
			meta: {
				interface: 'input',
				width: 'full',
			},
		},
	],
});