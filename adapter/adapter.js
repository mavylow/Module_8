var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Mobile = /** @class */ (function () {
    function Mobile() {
        this.number = "+375 44 467 2612";
    }
    Mobile.prototype.call = function () {
        console.log(this.number);
    };
    return Mobile;
}());
var Home = /** @class */ (function () {
    function Home() {
        this.number = "+375 17 467 2612";
    }
    Home.prototype.otherCall = function () {
        console.log(this.number);
    };
    return Home;
}());
var Adapter = /** @class */ (function (_super) {
    __extends(Adapter, _super);
    function Adapter() {
        var _this = _super.call(this) || this;
        _this.adaptee = new Home();
        return _this;
    }
    Adapter.prototype.call = function () {
        console.log(this.adaptee.number.replace("17", "44"));
    };
    return Adapter;
}(Mobile));
var mobile = new Mobile();
mobile.call();
var home = new Home();
home.otherCall();
var adapter = new Adapter();
adapter.call();
