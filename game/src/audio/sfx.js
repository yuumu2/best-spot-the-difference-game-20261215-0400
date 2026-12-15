let audio
export function unlock(){
  try{
    const Context=window.AudioContext||window.webkitAudioContext
    if(!Context)return
    audio??=new Context()
    if(audio.state==='suspended')audio.resume().catch(()=>{})
  }catch{audio=null}
}
export function sound(key){
  if(!audio||audio.state!=='running')return
  function note(freq,end,duration,delay=0,noise=false){
    const t=audio.currentTime+delay,g=audio.createGain()
    let src
    if(noise){
      const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate)
      const samples=buffer.getChannelData(0)
      for(let i=0;i<samples.length;i++)samples[i]=(Math.random()-.5)*(key==='roll'?Math.sin(i*.002):1)
      src=audio.createBufferSource()
      src.buffer=buffer
    }else{
      src=audio.createOscillator()
      src.frequency.setValueAtTime(freq,t)
      src.frequency.exponentialRampToValueAtTime(end,t+duration)
    }
    g.gain.setValueAtTime(.001,t)
    g.gain.linearRampToValueAtTime(noise?.09:.17,t+.006)
    g.gain.exponentialRampToValueAtTime(.001,t+duration)
    src.connect(g).connect(audio.destination)
    src.start(t)
    src.stop(t+duration)
  }
  if(key==='thup')note(196,42,.18)
  if(key==='tick')note(1350,600,.055)
  if(key==='hiss'||key==='roll')note(0,0,key==='roll'?.4:.24,0,true)
  if(key==='chime')for(const [i,f] of [523,659,784].entries())note(f,f,.32,.06+i*.07)
}
