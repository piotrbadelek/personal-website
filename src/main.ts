import "./style.css";
import {animate, engine, utils} from "animejs";

const [ $container ] = utils.$(".background_animation");

for (let i = 0; i < 100; i++) {
	const $particle = document.createElement("div");
	$particle.classList.add("particle");
	$container.appendChild($particle);
	animate($particle, {
		x: utils.random(-35, 30, 2) + "rem",
		y: utils.random(-30, 30, 2) + "rem",
		scale: [{ from: 0, to: 2 }, { to: 0 }],
		delay: utils.random(0, 1000),
		loop: true,
	});
}

engine.speed = 0.2;