var Component = /** @class */ (function () {
    function Component() {
    }
    return Component;
}());
var MainComponent = /** @class */ (function () {
    function MainComponent() {
    }
    MainComponent.prototype.operation = function () {
        console.log("main operation");
    };
    return MainComponent;
}());
var Decorator = /** @class */ (function () {
    function Decorator() {
    }
    return Decorator;
}());
var Decorator1 = /** @class */ (function () {
    function Decorator1(component) {
        this.component = component;
    }
    Decorator1.prototype.operation = function () {
        console.log("decorator1 operation");
        this.component.operation();
        return "success";
    };
    return Decorator1;
}());
var component = new MainComponent();
component.operation();
var decoratedComponent = new Decorator1(component);
decoratedComponent.operation();
