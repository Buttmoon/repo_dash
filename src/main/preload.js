const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  ipcRenderer: {
    myPing() {
      ipcRenderer.send('ipc-pims', 'ping');
    },
    close(){
      ipcRenderer.send('ipc-pims', 'close');
    },
    minimize(){
      ipcRenderer.send('ipc-pims' , 'minimize');
    },
    maximize(){
      ipcRenderer.send('ipc-pims' , 'maximize');
    },
    unmaximize(){
      ipcRenderer.send('ipc-pims' , 'unmaximize');
    },
    machineid(){
      return  ipcRenderer.invoke('FPMACHINE')
    },
    resize(w,h){
      return  ipcRenderer.invoke('resize', {w,h})
    },
    on(channel, func) {
      const validChannels = ['ipc-pims'];
      if (validChannels.includes(channel)) {
        // Deliberately strip event as it includes `sender`
        ipcRenderer.on(channel, (event, ...args) => func(...args));
      }
    },
    once(channel, func) {
      const validChannels = ['ipc-pims'];
      if (validChannels.includes(channel)) {
        // Deliberately strip event as it includes `sender`
        ipcRenderer.once(channel, (event, ...args) => func(...args));
      }
    },
  },
});
