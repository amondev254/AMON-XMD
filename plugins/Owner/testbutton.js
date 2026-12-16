export default {
    name: 'testbutton',
    aliases: ['tb'],
    description: 'Send a single select list (iOS and Android)',
    run: async (context) => {
        const { client, m, prefix } = context;

        await client.sendMessage(m.chat, { text: `Pick a command to run:
▸ ${prefix}ping - Check bot response time
▸ ${prefix}alive - Confirm bot is running
▸ ${prefix}menu - Open the main menu` });
    }
};
