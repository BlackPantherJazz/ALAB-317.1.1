class Vehicle {
    // Add appropriate types for all current Vehicle properties and method parameters.
    make: string;
    model: string;
    wheels: number;

    //For "status," use a union of literals to declare valid status options:
    // "started" or "stopped"
    status: "stopped" | "started" = "stopped"



    constructor(make: string, model: string, wheels: number) {
        this.make = make;
        this.model = model;
        this.wheels = wheels;
    }
    start() {
        this.status = "started";
    }
    stop() {
        this.status = "stopped";
    }
}

class Car extends Vehicle {
    constructor(make: string, model: string, wheels: number) {
        super(make, model, 4);
    }
}

class MotorCycle extends Vehicle {
    constructor(make: string, model: string, wheels: number) {
        super(make, model, 2);
    }
}

function printStatus(vehicle: Vehicle) {
    if (vehicle.status === "started") {
        console.log("The vehicle is running.");
    } else {
        console.log("The vehicle is stopped.");
    }
}



const myHarley = new MotorCycle("Harley-Davidson", "Low Rider S", 2);
myHarley.start();
printStatus(myHarley);
console.log(myHarley.make.toUpperCase());

const myBuick = new Car("Buick", "Regal", 4);
myBuick.wheels = myBuick.wheels - 1;
console.log(myBuick.wheels);
console.log(myBuick.model);



class NCycle<T> {
    make: T | T[];
    model: T | T[];
    wheels: number;

    //For "status," use a union of literals to declare valid status options:
    // "started" or "stopped"
    status: "stopped" | "started" = "stopped"



    constructor(make: T | T[], model: T | T[], wheels: number) {
        this.make = make;
        this.model = model;
        this.wheels = wheels;
    }

    start() {
        this.status = "started";
    }
    stop() {
        this.status = "stopped";
    }

    print(number: number = 0) {
        if (!Array.isArray(this.make) && !Array.isArray(this.model)) {
            console.log(`This is a ${this.make} ${this.model}`)
        }
        else if (Array.isArray(this.make) && Array.isArray(this.model) && this.make[number] && this.model[number]) {
        console.log(`This NCycle has a ${this.make[number]} ${this.model[number]} at ${number}.`)
        } else {
            console.log("This NCycle was not created properly.")
        }
    }
    printAll():void {
        if(!Array.isArray(this.make) && !Array.isArray(this.model)) {
            this.print()
        } else if (Array.isArray(this.make) && Array.isArray(this.model)){
            for (let x in this.make){
         if(this.make[x] && this.model[x])
            this.print(Number(x))
            }

        }
    }
}