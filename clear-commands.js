const { REST, Routes } = require('discord.js');

const token = process.env.BOT_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

if (!token || !clientId) {
    console.error('❌ ERRO: Variáveis de ambiente BOT_TOKEN e CLIENT_ID são obrigatórias!');
    process.exit(1);
}

const rest = new REST().setToken(token);

(async () => {
    try {
        console.log('🗑️  Limpando comandos duplicados...');

        if (guildId) {
            await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: [] });
            console.log('✅ Comandos do servidor limpos!');
        }

        await rest.put(Routes.applicationCommands(clientId), { body: [] });
        console.log('✅ Comandos globais limpos!');
        
        console.log('');
        console.log('Agora execute: npm run deploy');
    } catch (error) {
        console.error('Erro ao limpar comandos:', error);
    }
})();
