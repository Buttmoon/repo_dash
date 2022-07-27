// ES modules
import io from "socket.io-client";
const endPointprivate = 'wss://dev1.s1-pimstea.ru/private';
const endPointclient = 'wss://dev1.s1-pimstea.ru/client';
const endPointpublic = 'wss://dev1.s1-pimstea.ru/public';
const endPoint = 'wss://dev1.s1-pimstea.ru/public';
// creating socket clients to connect to defirents NPS in the broker0
const socketIO = (value: "login" | "private" , ssid?: string): any => {
    switch (value) {
        case "login":
            return io(endPointpublic);
        case "private":
            return io(endPointprivate, {
                query: {
                    tk: ssid
                }
            });
        default:
            return io(endPointprivate, {
                query: {
                    tk: ssid
                }
            });
    }
}

const adminReconnect = (token: string) => {
    // no now
}

export { socketIO, endPoint, adminReconnect }

