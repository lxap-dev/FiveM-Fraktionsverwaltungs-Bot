const { exec, spawn } = require('child_process');
const path = require('path');

let botProcess = null;
const botPath = GetResourcePath(GetCurrentResourceName());
const mainBotPath = path.join(botPath, '..', '..');

// Bot starten wenn Resource startet
on('onResourceStart', (resourceName) => {
    if (GetCurrentResourceName() !== resourceName) return;
    
    console.log('^5[FRAKTIONSBOT]^0 Starte Discord Bot...');
    
    // Prüfe ob node_modules existiert
    const fs = require('fs');
    const nodeModulesPath = path.join(mainBotPath, 'node_modules');
    
    if (!fs.existsSync(nodeModulesPath)) {
        console.log('^3[FRAKTIONSBOT]^0 Installiere Abhängigkeiten...');
        exec('npm install', { cwd: mainBotPath }, (error) => {
            if (error) {
                console.log('^1[FRAKTIONSBOT]^0 Fehler bei npm install:', error.message);
                return;
            }
            startBot();
        });
    } else {
        startBot();
    }
});

// Bot stoppen wenn Resource stoppt
on('onResourceStop', (resourceName) => {
    if (GetCurrentResourceName() !== resourceName) return;
    
    if (botProcess) {
        console.log('^5[FRAKTIONSBOT]^0 Stoppe Discord Bot...');
        botProcess.kill();
        botProcess = null;
    }
});

function startBot() {
    const indexPath = path.join(mainBotPath, 'src', 'index.js');
    
    botProcess = spawn('node', [indexPath], {
        cwd: mainBotPath,
        stdio: ['pipe', 'pipe', 'pipe']
    });
    
    botProcess.stdout.on('data', (data) => {
        const lines = data.toString().trim().split('\n');
        lines.forEach(line => {
            if (line.includes('[READY]')) {
                console.log('^2[FRAKTIONSBOT]^0 ' + line);
            } else if (line.includes('[FEHLER]')) {
                console.log('^1[FRAKTIONSBOT]^0 ' + line);
            } else if (line.includes('[INFO]')) {
                console.log('^5[FRAKTIONSBOT]^0 ' + line);
            } else {
                console.log('^5[FRAKTIONSBOT]^0 ' + line);
            }
        });
    });
    
    botProcess.stderr.on('data', (data) => {
        console.log('^1[FRAKTIONSBOT ERROR]^0 ' + data.toString().trim());
    });
    
    botProcess.on('close', (code) => {
        if (code !== null && code !== 0) {
            console.log('^1[FRAKTIONSBOT]^0 Bot wurde mit Code ' + code + ' beendet');
        }
        botProcess = null;
    });
    
    botProcess.on('error', (error) => {
        console.log('^1[FRAKTIONSBOT]^0 Konnte Bot nicht starten:', error.message);
    });
}

// Befehl zum manuellen Neustarten
RegisterCommand('restartbot', (source) => {
    if (source !== 0) return; // Nur Server-Konsole
    
    console.log('^5[FRAKTIONSBOT]^0 Neustart wird durchgeführt...');
    
    if (botProcess) {
        botProcess.kill();
        botProcess = null;
    }
    
    setTimeout(() => {
        startBot();
    }, 2000);
}, true);

// Befehl zum Stoppen
RegisterCommand('stopbot', (source) => {
    if (source !== 0) return;
    
    if (botProcess) {
        console.log('^5[FRAKTIONSBOT]^0 Bot wird gestoppt...');
        botProcess.kill();
        botProcess = null;
    } else {
        console.log('^3[FRAKTIONSBOT]^0 Bot läuft nicht.');
    }
}, true);

// Befehl zum Starten
RegisterCommand('startbot', (source) => {
    if (source !== 0) return;
    
    if (botProcess) {
        console.log('^3[FRAKTIONSBOT]^0 Bot läuft bereits.');
    } else {
        console.log('^5[FRAKTIONSBOT]^0 Bot wird gestartet...');
        startBot();
    }
}, true);