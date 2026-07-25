function updateClock() {
    // Fusos horários diferentes
    const timeZones = [
        { name: 'Brasil (São Paulo)', tz: 'America/Sao_Paulo' },
        { name: 'USA (Nova York)', tz: 'America/New_York' },
        { name: 'Europa (Londres)', tz: 'Europe/London' },
        { name: 'Ásia (Tokyo)', tz: 'Asia/Tokyo' }
    ];

    const clocksContainer = document.getElementById('clocks-container');
    clocksContainer.innerHTML = '';

    timeZones.forEach(zone => {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('pt-BR', {
            timeZone: zone.tz,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        const time = formatter.format(now);

        const clockDiv = document.createElement('div');
        clockDiv.className = 'clock';
        clockDiv.innerHTML = `
            <h3>${zone.name}</h3>
            <div class="time">${time}</div>
        `;
        clocksContainer.appendChild(clockDiv);
    });
}

// Atualizar relógio a cada segundo
setInterval(updateClock, 1000);

// Atualizar imediatamente ao carregar
updateClock();