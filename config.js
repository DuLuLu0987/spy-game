// P2P 配對伺服器的設定。留空就使用 PeerJS 的免費公用伺服器，一般不需要修改。
// 有玩家一直連不上時，可以改用自己的伺服器，或加上中繼（TURN）伺服器，例如：
// globalThis.SPYGAME_PEER = {
//   host: 'my-peer-server.example.com', port: 443, path: '/', secure: true,
//   config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'turn:turn.example.com:3478', username: '帳號', credential: '密碼' }] }
// };
// 注意：這個檔案是公開的，不要放需要保密的長期密碼。
globalThis.SPYGAME_PEER = null;
