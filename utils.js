function isValidName(name) {
    if (!name || name.trim().length === 0) return false;
    
    if (/\d/.test(name)) return false;
    
    if (name.length < 2) return false;
    
    if (/^(.)\1+$/.test(name)) return false;
    
    if (/[^a-záàâãéèêíïóôõöúçñ\s'-]/i.test(name)) return false;
    
    return true;
}

function hasServerTag(member, serverTag) {
    if (!serverTag) return false;
    
    const nickname = member.nickname || member.user.username;
    return nickname.includes(serverTag);
}

function calculateTickets(member, bonusRoles, tagEnabled, serverTag, tagQuantity = 1) {
    const tickets = {
        base: 1,
        roles: {},
        tag: false,
        tagQuantity: 0
    };

    for (const [roleId, roleData] of Object.entries(bonusRoles)) {
        if (member.roles.cache.has(roleId)) {
            const roleName = typeof roleData === 'string' ? roleData : roleData.name;
            const quantity = typeof roleData === 'object' ? roleData.quantity : 1;
            tickets.roles[roleName] = quantity;
        }
    }

    if (tagEnabled && hasServerTag(member, serverTag)) {
        tickets.tag = true;
        tickets.tagQuantity = tagQuantity;
    }

    return tickets;
}

function formatTicketsList(tickets) {
    const list = [];
    
    list.push('Ficha base (1)');
    
    for (const [roleName, quantity] of Object.entries(tickets.roles)) {
        list.push(`${roleName} (+${quantity})`);
    }
    
    if (tickets.tag && tickets.tagQuantity) {
        list.push(`TAG (+${tickets.tagQuantity})`);
    }
    
    return list;
}

function getTotalTickets(tickets) {
    let total = tickets.base;
    Object.values(tickets.roles).forEach(count => total += count);
    if (tickets.tag && tickets.tagQuantity) total += tickets.tagQuantity;
    return total;
}

module.exports = {
    isValidName,
    hasServerTag,
    calculateTickets,
    formatTicketsList,
    getTotalTickets
};
