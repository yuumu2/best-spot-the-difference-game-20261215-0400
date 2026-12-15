export function createAudio() {
  let ctx
  function unlock() {
    try {
      const Audio=globalThis.AudioContext??globalThis.webkitAudioContext
      if(!Audio) return
      ctx??=new Audio()
      if(ctx.state==='suspended') ctx.resume().catch(()=>{})
    } catch { ctx=null }
  }
  function tone(hz,end,duration,gain,delay=0,wave='sine') {
    const t=ctx.currentTime+delay
    const osc=ctx.createOscillator(),env=ctx.createGain()
    osc.type=wave
    osc.frequency.setValueAtTime(hz,t)
    osc.frequency.exponentialRampToValueAtTime(end,t+duration)
    env.gain.setValueAtTime(.0001,t)
    env.gain.exponentialRampToValueAtTime(gain,t+.005)
    env.gain.exponentialRampToValueAtTime(.0001,t+duration)
    osc.connect(env).connect(ctx.destination)
    osc.start(t)
    osc.stop(t+duration)
  }
  function hiss() {
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.24),ctx.sampleRate)
    const data=buffer.getChannelData(0)
    for(let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*.12*(1-i/data.length)**2
    const src=ctx.createBufferSource()
    src.buffer=buffer
    src.connect(ctx.destination)
    src.start()
  }
  function play(sound) {
    if(!ctx) return
    try {
      switch(sound) {
        case 'thup': tone(185,43,.19,.5); break
        case 'tick': tone(1250,670,.065,.13,0,'triangle'); break
        case 'hiss': hiss(); break
        case 'roll':
          for(let n=0;n<9;n++) tone(96+n*9,60,.085,.105,n*.04,'triangle')
          break
        case 'chime':
          ;[523,659,784].forEach((hz,n)=>tone(hz,hz,.42,.11,.06+n*.08))
          break
      }
    } catch { /* The game remains playable if the sound device is lost. */ }
  }
  return {unlock,play}
}
