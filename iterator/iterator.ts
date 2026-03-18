interface IIterator<T> {
  next(): T;
  prev(): T;
  rewind(): void;

}

interface IClients {
  getIterator(): void;
}

interface IClient {
  role: "user" | "admin";
  id: string;
}

class Clients implements IClients {
  public clients: IClient[] = [];

  constructor(clients: IClient[]) {
    this.clients = clients;
  }

  getIterator() {
    return new ClientsIterator(this)
  }
  getClients() {
    return this.clients;
  }
}

class ClientsIterator implements IIterator<IClient> {
  private collection: Clients;

  private position: number = 0;
  private userPosition: number = 0;
  private adminPosition: number = 0;

  constructor(collection: Clients) {
    this.collection = collection;
  }

  next() {
    return this.collection.getClients()[++this.position];
  }
  prev() {
    return this.collection.getClients()[--this.position];
  }

  rewind() {
    this.position = 0;
    return this.collection.getClients()[this.position];
  }

  getNextUser() {
    return this.collection.getClients().filter((u) => u.role === "user")[++this.userPosition];
  }
  getPrevUser() {
    return this.collection.getClients().filter((u) => u.role === "user")[--this.userPosition];
  }
  getNextAdmin() {
    return this.collection.getClients().filter((u) => u.role === "admin")[++this.adminPosition];
  }
  getPrevAdmin() {
    return this.collection.getClients().filter((u) => u.role === "admin")[--this.adminPosition];
  }
}

const clients = new Clients([
    { role: "user", id: "1" },
    { role: "admin", id: "2" },
    { role: "user", id: "3" },
    { role: "user", id: "4" },
    { role: "admin", id: "5" },
  ])

  const iterator = clients.getIterator()

  console.log(iterator.next())
  console.log(iterator.next())
  console.log(iterator.prev())
  console.log(iterator.getNextUser())
  console.log(iterator.getNextAdmin())