const { EmbedBuilder } = require('discord.js');

/**
 * @param {{ data: Object }} param0
 * @returns {EmbedBuilder}
 */
const getUserBrawlStatsEmbed = ({ data }) => {
    try {
        const embed = new EmbedBuilder()
            .setColor('#FFCC00')
            .setDescription(`## ${data.name} ${data.tag}`)
            .setAuthor({ name: data.name, iconURL: data.icon?.url })
            .addFields(
                { name: '💠 ESTADÍSTICAS', value: '\u200B' },
                { name: '📅 Creación', value: new Date(data.createdTime).toLocaleDateString(), inline: true },
                { name: '🏰 Club', value: data.club?.name || 'Sin club', inline: true },
                { name: '🏆 Copas', value: `${data.trophies}`, inline: true },
                { name: '🚀 Copas máximas', value: `${data.highestTrophies}`, inline: true },
                { name: '🧩 Brawlers', value: `${data.brawlers.length}`, inline: true },
                { name: '🔥 Racha', value: data.starPlayer ? 'Sí' : 'No', inline: true },

                { name: '🎯 VICTORIAS', value: '\u200B' },
                { name: '🏅 Desafíos', value: `${data.challengeVictories || 0}`, inline: true },
                { name: '🛡️ Supervivencia (equipo)', value: `${data.soloVictories || 0}`, inline: true },
                { name: '⚔️ Supervivencia (solitario)', value: `${data.duoVictories || 0}`, inline: true },
                { name: '🤝 3v3', value: `${data.trophies3v3 || 0}`, inline: true }
            )
            .setFooter({
                text: 'Estadísticas de Brawl Stars',
                iconURL: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Brawl_Stars_Logo.png'
            })
            .setTimestamp();

        return embed;
    } catch (error) {
        console.error(error);
        return new EmbedBuilder()
            .setColor('Red')
            .setTitle('Error')
            .setDescription('No se pudo generar el embed del jugador.');
    }
}

module.exports = { getUserBrawlStatsEmbed };
