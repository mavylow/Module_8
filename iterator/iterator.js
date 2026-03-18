var Clients = /** @class */ (function () {
    function Clients(clients) {
        this.clients = [];
        this.clients = clients;
    }
    Clients.prototype.getIterator = function () {
        return new ClientsIterator(this);
    };
    Clients.prototype.getClients = function () {
        return this.clients;
    };
    return Clients;
}());
var ClientsIterator = /** @class */ (function () {
    function ClientsIterator(collection) {
        this.position = 0;
        this.userPosition = 0;
        this.adminPosition = 0;
        this.collection = collection;
    }
    ClientsIterator.prototype.next = function () {
        return this.collection.getClients()[++this.position];
    };
    ClientsIterator.prototype.prev = function () {
        return this.collection.getClients()[--this.position];
    };
    ClientsIterator.prototype.rewind = function () {
        this.position = 0;
        return this.collection.getClients()[this.position];
    };
    ClientsIterator.prototype.getNextUser = function () {
        return this.collection.getClients().filter(function (u) { return u.role === "user"; })[++this.userPosition];
    };
    ClientsIterator.prototype.getPrevUser = function () {
        return this.collection.getClients().filter(function (u) { return u.role === "user"; })[--this.userPosition];
    };
    ClientsIterator.prototype.getNextAdmin = function () {
        return this.collection.getClients().filter(function (u) { return u.role === "admin"; })[++this.adminPosition];
    };
    ClientsIterator.prototype.getPrevAdmin = function () {
        return this.collection.getClients().filter(function (u) { return u.role === "admin"; })[--this.adminPosition];
    };
    return ClientsIterator;
}());
var clients = new Clients([
    { role: "user", id: "1" },
    { role: "admin", id: "2" },
    { role: "user", id: "3" },
    { role: "user", id: "4" },
    { role: "admin", id: "5" },
]);
var iterator = clients.getIterator();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.prev());
console.log(iterator.getNextUser());
console.log(iterator.getNextAdmin());
