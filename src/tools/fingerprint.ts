export const resize = async (w:number,h:number) => {
    let win = window as any;
        return await win?.electron.ipcRenderer.resize(w,h)
}
export const FP = async () => {
    let win = window as any;
        return await win?.electron.ipcRenderer.machineid()
}