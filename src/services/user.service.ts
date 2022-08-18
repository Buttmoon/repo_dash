import { BaseService } from './base.service';

export class UserService {
  socket: BaseService = new BaseService('login');
  private: BaseService;
  ssid: string;

  constructor(ssid: string) {
    this.ssid = ssid;
    this.private = new BaseService('private', this.ssid);
  }

  public async userList() {
    return new Promise((resolve, reject) => {
      this.private
        .emit('user.getlist', {})
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          console.log(err);
        });
    });
  }
}
