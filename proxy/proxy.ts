interface IService {
  connection(): void;
}

class Service implements IService {
  connection(): void {
    console.log("connected");
  }
}

class ProxyService implements IService {
  private token: string | null;

  private service: Service;

  constructor( service: Service, token = null,) {
    this.token = token;
    this.service = service
  }

  connection(): void {
    if(this.checkAuth()) {
     console.log("with auth");
     this.service.connection()
    } else {
        console.log("without auth");
    }
   
  }

  checkAuth() {
    if (this.token) {
      return true;
    }
    return false;
  }

  setToken(token: string) {
    this.token = token;
  }
}


const service = new Service()

const proxy = new ProxyService(service)

proxy.connection()

proxy.setToken("token")

proxy.connection()

