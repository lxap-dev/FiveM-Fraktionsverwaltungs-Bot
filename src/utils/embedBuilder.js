export const createAdminEmbed = () => {
    return {
        color: 0x009900, // Green color for "Neue Fraktion"
        title: 'Administrative Actions',
        description: 'Please select an action below:',
        fields: [
            {
                name: 'Actions',
                value: 'Click a button to proceed.'
            }
        ],
        timestamp: new Date(),
        footer: {
            text: 'Faction Management'
        },
        components: [
            {
                type: 1,
                components: [
                    {
                        type: 2,
                        label: 'Neue Fraktion',
                        style: 3, // Green
                        custom_id: 'new_faction'
                    },
                    {
                        type: 2,
                        label: 'Fraktions Warn',
                        style: 4, // Orange
                        custom_id: 'faction_warn'
                    },
                    {
                        type: 2,
                        label: 'Fraktions Auflösung',
                        style: 1, // Red
                        custom_id: 'faction_dissolution'
                    }
                ]
            }
        ]
    };
};

export const createResultEmbed = (name, reason = null) => {
    return {
        color: 0x0000FF, // Blue color for result embed
        title: 'Faction Action Result',
        fields: [
            {
                name: 'Faction Name',
                value: name,
                inline: true
            },
            {
                name: 'Reason',
                value: reason ? reason : 'N/A',
                inline: true
            }
        ],
        timestamp: new Date(),
        footer: {
            text: 'Faction Management'
        }
    };
};