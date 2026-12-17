// Plays the temple camera straight into a <video> over WebRTC (WHEP, the protocol MediaMTX serves).
// Reconnects every 3 s while the camera or the network is down. Returns a function that stops it.
export function watchStream(url, { onStream, onDown }) {
  let pc, timer;
  let stopped = false;

  const retry = () => {
    pc?.close();
    if (stopped) return;
    onDown();
    clearTimeout(timer);
    timer = setTimeout(connect, 3000);
  };

  async function connect() {
    let me;
    try {
      me = pc = new RTCPeerConnection();
      me.addTransceiver("video", { direction: "recvonly" });
      me.addTransceiver("audio", { direction: "recvonly" });
      me.ontrack = (e) => onStream(e.streams[0]);
      me.onconnectionstatechange = () => me === pc && me.connectionState === "failed" && retry();

      await me.setLocalDescription();
      // the offer must list this device's network routes; a slow one isn't worth waiting for
      await Promise.race([
        new Promise((done) => (me.onicecandidate = (e) => !e.candidate && done())),
        new Promise((done) => setTimeout(done, 1000)),
      ]);
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/sdp" }, body: me.localDescription.sdp });
      if (!res.ok) throw new Error(`camera: ${res.status}`);
      await me.setRemoteDescription({ type: "answer", sdp: await res.text() });
    } catch {
      if (me === pc) retry();
    }
  }

  connect();
  return () => {
    stopped = true;
    clearTimeout(timer);
    pc?.close();
  };
}
