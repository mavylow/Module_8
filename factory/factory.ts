abstract class Logistics {
    public abstract deliverTransport(): Transport

    public typeOfDeliver(): void {
        console.log("delivered...")
        const transport = this.deliverTransport()
        transport.deliver()
    }
}

interface Transport {
    deliver(): void
}

class Ship implements Transport {
    deliver(): void {
        console.log("by ship")
    }
}
class Truck implements Transport {
    deliver(): void {
        console.log("by track")
    }
}

class shipLogistics extends Logistics {
    public deliverTransport() {
        return new Ship()
    }
} 
class trackLogistics extends Logistics {
    public deliverTransport() {
        return new Truck()
    }
} 

const ship = new shipLogistics()
ship.typeOfDeliver()

const track = new trackLogistics()
track.typeOfDeliver()