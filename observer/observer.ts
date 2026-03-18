interface ISubscriber {
  update(context: Publisher): void;
}

interface IPublisher {
  subscribe(subscriber: Subscriber): void;
  unsubscribe(subscriber: Subscriber): void;
  notifySubscribers(subscriber: Subscriber): void;
  mainLogic(subscriber: Subscriber): void;
}

class Subscriber implements ISubscriber {
  public subscriber: string;
  public notify: boolean;

  constructor(subscriber: string, notify = false) {
    this.subscriber = subscriber;
    this.notify = notify;
  }

  update(context: Publisher): void {
    console.log(context);
    this.notify = true;
  }
}

class Publisher implements IPublisher {
  public subscribers: Subscriber[];

  constructor() {
    this.subscribers = []
  }

  subscribe(subscriber: Subscriber) {
    this.subscribers.push(subscriber);
  }
  unsubscribe(subscriber: Subscriber) {
    this.subscribers.filter((s)=>s.subscriber !== subscriber.subscriber);
  }

  notifySubscribers() {
    this.subscribers.forEach((sub)=> sub.update(this))
  }

  mainLogic() {
    console.log('main logic')
  }
}

const publisher = new Publisher()

const s1 = new Subscriber("1")
const s2 = new Subscriber("2")
const s3 = new Subscriber("3")

console.log(s1, s2, s3)

publisher.subscribe(s1)
publisher.subscribe(s3)

publisher.notifySubscribers()
console.log(s1, s2, s3)
