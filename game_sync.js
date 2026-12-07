const { SyncBackupClient } = require("syncbackup-js");

// 32-byte zero-lag multiplayer position & score sync
const net = new SyncBackupClient(process.env.SYNCBACKUP_KEY || "");

async function syncPlayerPosition(playerSlot, packedCoords) {
  await net.patch(playerSlot, packedCoords);
  return await net.read(playerSlot);
}

syncPlayerPosition(1, 1024768).then((res) => console.log("Player synced in 32 bytes:", res));
