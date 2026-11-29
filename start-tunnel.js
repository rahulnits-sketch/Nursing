import localtunnel from 'localtunnel';
import fs from 'fs';

(async () => {
  try {
    console.log("Opening tunnel to localhost:3000...");
    const tunnel = await localtunnel({ port: 3000, subdomain: 'nurse-sathi-' + Math.floor(1000 + Math.random() * 9000) });

    const info = `
=========================================
🩺 NURSE SATHI PUBLIC DEMO LINK:
${tunnel.url}

Public IP / Tunnel Password:
103.119.242.115
=========================================
`;
    console.log(info);
    fs.writeFileSync('tunnel-url.txt', tunnel.url);

    tunnel.on('close', () => {
      console.log("Tunnel closed");
    });
  } catch (err) {
    console.error("Tunnel error:", err);
  }
})();
