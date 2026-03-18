abstract class Component {
  abstract operation(): void;
}

class MainComponent implements Component {
  operation(): void {
    console.log("main operation");
  }
}

abstract class Decorator {
  abstract operation(): string;
}

class Decorator1 {
  protected component: Component;

  constructor(component: Component) {
    this.component = component;
  }

  operation() {
    console.log("decorator1 operation");
    this.component.operation();
    return "success";
  }
}


const component = new MainComponent()
component.operation()

const decoratedComponent = new Decorator1(component)
decoratedComponent.operation()