/**
 * Share command metadata from a common spot to be used for both runtime and registration.
 */

import {
	ApplicationCommandType,
	PermissionFlagsBits,
} from 'discord-api-types/v10';

/**
 * Send command to send a message payload from JSON.
 * @type {import('discord-api-types/v10').RESTPostAPIApplicationCommandsJSONBody}
 */
export const SEND_COMMAND = {
	name: 'send',
	description: 'Send a message payload to the channel',
	default_member_permissions: String(PermissionFlagsBits.ManageWebhooks),
	type: ApplicationCommandType.ChatInput,
};
