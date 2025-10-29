const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ('data' in command) {
        commands.push(command.data.toJSON());
    }
}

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
        console.log(`Registrando ${commands.length} comandos slash...`);

        let data;
        if (guildId) {
            data = await rest.put(
                Routes.applicationGuildCommands(clientId, guildId),
                { body: commands }
            );
            console.log(`✅ ${data.length} comandos registrados no servidor ${guildId}!`);
        } else {
            data = await rest.put(
                Routes.applicationCommands(clientId),
                { body: commands }
            );
            console.log(`✅ ${data.length} comandos registrados globalmente!`);
            console.log('⚠️  Comandos globais podem levar até 1 hora para aparecer.');
        }
    } catch (error) {
        console.error('Erro ao registrar comandos:', error);
    }
})();
