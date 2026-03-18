var Subscriber = /** @class */ (function () {
    function Subscriber(subscriber, notify) {
        if (notify === void 0) { notify = false; }
        this.subscriber = subscriber;
        this.notify = notify;
    }
    Subscriber.prototype.update = function (context) {
        console.log(context);
        this.notify = true;
    };
    return Subscriber;
}());
var Publisher = /** @class */ (function () {
    function Publisher() {
        this.subscribers = [];
    }
    Publisher.prototype.subscribe = function (subscriber) {
        this.subscribers.push(subscriber);
    };
    Publisher.prototype.unsubscribe = function (subscriber) {
        this.subscribers.filter(function (s) { return s.subscriber !== subscriber.subscriber; });
    };
    Publisher.prototype.notifySubscribers = function () {
        var _this = this;
        this.subscribers.forEach(function (sub) { return sub.update(_this); });
    };
    Publisher.prototype.mainLogic = function () {
        console.log('main logic');
    };
    return Publisher;
}());
var publisher = new Publisher();
var s1 = new Subscriber("1");
var s2 = new Subscriber("2");
var s3 = new Subscriber("3");
console.log(s1, s2, s3);
publisher.subscribe(s1);
publisher.subscribe(s3);
publisher.notifySubscribers();
console.log(s1, s2, s3);
