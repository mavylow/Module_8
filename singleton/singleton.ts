class Client {
  public static instance: Client | null = null;

  private constructor() {
    console.log("client setup");
  }

  public static getClient() {
    if (Client.instance === null) {
      Client.instance = new Client();
    }
    return Client.instance;
  }

  public get(query: string) {
    console.log(query, "get");
  }
  public mutation(query: string) {
    console.log(query, "mutation");
  }
}
