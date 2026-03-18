var Service = /** @class */ (function () {
    function Service() {
    }
    Service.prototype.connection = function () {
        console.log("connected");
    };
    return Service;
}());
var ProxyService = /** @class */ (function () {
    function ProxyService(service, token) {
        if (token === void 0) { token = null; }
        this.token = token;
        this.service = service;
    }
    ProxyService.prototype.connection = function () {
        if (this.checkAuth()) {
            console.log("with auth");
            this.service.connection();
        }
        else {
            console.log("without auth");
        }
    };
    ProxyService.prototype.checkAuth = function () {
        if (this.token) {
            return true;
        }
        return false;
    };
    ProxyService.prototype.setToken = function (token) {
        this.token = token;
    };
    return ProxyService;
}());
var service = new Service();
var proxy = new ProxyService(service);
proxy.connection();
proxy.setToken("token");
proxy.connection();
