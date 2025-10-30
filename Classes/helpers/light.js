export class Light {
    switchOn = true;
    switchOff = false;
    counter = 0;

    constructor(){

    }

    powerOn(switchOn, counter){
        if(counter >= 5){
            console.log("STOP PLAYING WITH THE LIGHTS!");
            this.counter++;
        }
        else if (switchOn){
            console.log("The light is already on.");
            this.counter++;
        }
        else{
            console.log("The light is now on.");
            this.switchOn = true;
            this.switchOff = false;
            this.counter++;
        }
    }

    powerOff(switchOff, counter){
        if(counter >= 5){
            console.log("STOP PLAYING WITH THE LIGHTS!");
            this.counter++;
        }
        else if (switchOff){
            console.log("The light is already off.");
            this.counter++;
        }
        else{
            console.log("The light is now off.");
            this.switchOff = true;
            this.switchOn = false;
            this.counter++;
        }
    }
}