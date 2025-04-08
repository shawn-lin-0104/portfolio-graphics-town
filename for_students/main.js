/* import { SimpleHouse } from "./house.js";
import { CircularTrack, TrackCube, TrackCar } from "./track.js";
import { Helicopter, Helipad } from "./helicopter.js";
import { ShinySculpture } from "./shinySculpture.js";
import { MorphTest } from "./morph.js";
 */
import { House, House_Triangle} from "./house.js";
import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { Car } from "./car.js";

export function main(world) {
    world.renderer.shadowMap.enabled = true;

    // first layer of house
    for (let i = -19; i < -1; i += 3.5) {
        let tmp = Math.random();
        let house;
        if (tmp < 0.5) {
            house = new House();
        }
        else {
            house = new House_Triangle();
        }
        house.objects[0].translateX(i);
        house.objects[0].translateZ(15);
        world.add(house);
    }

    // second layer of house
    for (let i = -19; i < -1; i += 3.5) {
        let tmp = Math.random();
        let house;
        if (tmp < 0.5) {
            house = new House();
        }
        else {
            house = new House_Triangle();
        }
        house.objects[0].translateX(i);
        if (house instanceof House_Triangle){
            house.objects[0].translateZ(2);
        }
        house.objects[0].translateZ(7);
        world.add(house);
    }
    
    {
        // Add a rectangle to the scene
        let geometry = new T.BoxGeometry(25, 0.5, 3.5); // width, height, depth
        let material = new T.MeshStandardMaterial({ color: "grey" });
        let rectangle = new T.Mesh(geometry, material);
        rectangle.position.set(-7.5, 0, 13); // Position it slightly above the ground
        rectangle.castShadow = true;
        rectangle.receiveShadow = true;
        world.scene.add(rectangle);

        // Add a rectangle to the scene
        let geometry_2 = new T.BoxGeometry(25, 0.5, 3.5); // width, height, depth
        let rectangle_2 = new T.Mesh(geometry_2, material);
        rectangle_2.rotateY(Math.PI / 2);
        rectangle_2.position.set(3.5, 0, 7.5); // Position it slightly above the ground
        rectangle.castShadow = true;
        rectangle.receiveShadow = true;
        world.scene.add(rectangle_2);
    }
    


    let car = new Car(-20, 0.25, 12);
    world.add(car);

    let car_2 = new Car(1, 0.25, 14);
    world.add(car_2);

    world.groundplane.mesh.receiveShadow = true;
    let light = new T.DirectionalLight("white", 2);
    light.position.set(12, 12, 12);
    light.castShadow = true;
    world.scene.add(light);

    let shadowHelper = new T.CameraHelper(light.shadow.camera);
    world.scene.add(shadowHelper);
}

