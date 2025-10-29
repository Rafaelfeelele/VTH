const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const PARTICIPANTS_FILE = path.join(DATA_DIR, 'participants.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');
const BLACKLIST_FILE = path.join(DATA_DIR, 'blacklist.json');

if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

class Database {
    constructor() {
        this.participants = this.loadJSON(PARTICIPANTS_FILE, {});
        this.config = this.loadJSON(CONFIG_FILE, {
            hashtag: null,
            hashtagLocked: false,
            bonusRoles: {},
            tagEnabled: false,
            serverTag: null,
            tagQuantity: 1,
            vigiaEnabled: false,
            allowedUsers: []
        });
        this.blacklist = this.loadJSON(BLACKLIST_FILE, []);
    }

    loadJSON(file, defaultValue) {
        try {
            if (fs.existsSync(file)) {
                return JSON.parse(fs.readFileSync(file, 'utf8'));
            }
        } catch (error) {
            console.error(`Erro ao carregar ${file}:`, error);
        }
        return defaultValue;
    }

    saveParticipants() {
        fs.writeFileSync(PARTICIPANTS_FILE, JSON.stringify(this.participants, null, 2));
    }

    saveConfig() {
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(this.config, null, 2));
    }

    saveBlacklist() {
        fs.writeFileSync(BLACKLIST_FILE, JSON.stringify(this.blacklist, null, 2));
    }

    addParticipant(userId, nome, sobrenome, hashtag, messageId) {
        const fullName = `${nome} ${sobrenome}`;
        this.participants[userId] = {
            nome,
            sobrenome,
            fullName,
            hashtag,
            messageId,
            tickets: { base: 1, roles: {}, tag: false },
            timestamp: Date.now()
        };
        this.saveParticipants();
    }

    removeParticipant(userId) {
        delete this.participants[userId];
        this.saveParticipants();
    }

    isRegistered(userId) {
        return this.participants.hasOwnProperty(userId);
    }

    isNameTaken(nome, sobrenome, excludeUserId = null) {
        const fullName = `${nome} ${sobrenome}`.toLowerCase();
        for (const [userId, data] of Object.entries(this.participants)) {
            if (userId !== excludeUserId && data.fullName.toLowerCase() === fullName) {
                return true;
            }
        }
        return false;
    }

    getParticipant(userId) {
        return this.participants[userId];
    }

    getAllParticipants() {
        return Object.entries(this.participants).map(([userId, data]) => ({
            userId,
            ...data
        }));
    }

    updateTickets(userId, ticketData) {
        if (this.participants[userId]) {
            this.participants[userId].tickets = ticketData;
            this.saveParticipants();
        }
    }

    setHashtag(hashtag) {
        this.config.hashtag = hashtag;
        this.saveConfig();
    }

    lockHashtag() {
        this.config.hashtagLocked = true;
        this.saveConfig();
    }

    addBonusRole(roleId, roleName, quantity = 1) {
        this.config.bonusRoles[roleId] = { name: roleName, quantity: quantity };
        this.saveConfig();
    }

    removeBonusRole(roleId) {
        delete this.config.bonusRoles[roleId];
        this.saveConfig();
    }

    setTagEnabled(enabled, tag = null) {
        this.config.tagEnabled = enabled;
        if (tag) this.config.serverTag = tag;
        this.saveConfig();
    }

    setTagQuantity(quantity) {
        this.config.tagQuantity = quantity;
        this.saveConfig();
    }

    addToBlacklist(userId, username, reason = 'Sem motivo especificado') {
        if (!this.blacklist.find(u => u.userId === userId)) {
            this.blacklist.push({ userId, username, reason, addedAt: Date.now() });
            this.saveBlacklist();
        }
    }

    getBlacklistReason(userId) {
        const user = this.blacklist.find(u => u.userId === userId);
        return user ? user.reason : null;
    }

    removeFromBlacklist(userId) {
        this.blacklist = this.blacklist.filter(u => u.userId !== userId);
        this.saveBlacklist();
    }

    isBlacklisted(userId) {
        return this.blacklist.some(u => u.userId === userId);
    }

    clearParticipants() {
        this.participants = {};
        this.saveParticipants();
    }

    clearAll() {
        this.participants = {};
        this.config = {
            hashtag: null,
            hashtagLocked: false,
            bonusRoles: {},
            tagEnabled: false,
            serverTag: null,
            tagQuantity: 1,
            vigiaEnabled: false,
            allowedUsers: []
        };
        this.saveParticipants();
        this.saveConfig();
    }

    setVigiaEnabled(enabled) {
        this.config.vigiaEnabled = enabled;
        this.saveConfig();
    }

    addAllowedUser(userId, username) {
        if (!this.config.allowedUsers) {
            this.config.allowedUsers = [];
        }
        if (!this.config.allowedUsers.find(u => u.userId === userId)) {
            this.config.allowedUsers.push({ userId, username });
            this.saveConfig();
        }
    }

    removeAllowedUser(userId) {
        if (!this.config.allowedUsers) {
            this.config.allowedUsers = [];
        }
        this.config.allowedUsers = this.config.allowedUsers.filter(u => u.userId !== userId);
        this.saveConfig();
    }

    isUserAllowed(userId) {
        if (!this.config.allowedUsers) return false;
        return this.config.allowedUsers.some(u => u.userId === userId);
    }

    getTotalTickets(userId) {
        const participant = this.participants[userId];
        if (!participant) return 0;

        let total = participant.tickets.base;
        Object.values(participant.tickets.roles).forEach(count => total += count);
        if (participant.tickets.tag) total += this.config.tagQuantity;

        return total;
    }

    getStatistics() {
        const stats = {
            totalParticipants: Object.keys(this.participants).length,
            totalTickets: 0,
            ticketsByRole: {},
            ticketsByTag: 0
        };

        for (const [userId, data] of Object.entries(this.participants)) {
            stats.totalTickets += this.getTotalTickets(userId);

            for (const [roleId, roleName] of Object.entries(data.tickets.roles)) {
                if (!stats.ticketsByRole[roleName]) {
                    stats.ticketsByRole[roleName] = 0;
                }
                stats.ticketsByRole[roleName]++;
            }

            if (data.tickets.tag) {
                stats.ticketsByTag += this.config.tagQuantity;
            }
        }

        return stats;
    }
}

module.exports = new Database();