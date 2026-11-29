"use strict";

const form = document.getElementById("sj-form");
const address = document.getElementById("sj-address");
const searchEngine = document.getElementById("sj-search-engine");
const error = document.getElementById("sj-error");
const errorCode = document.getElementById("sj-error-code");

const asset = (path) => new URL(path, document.baseURI).toString();
const wispUrl = "wss://scramjet-i6k0.onrender.com/wisp/";

const { ScramjetController } = $scramjetLoadController();

const scramjet = new ScramjetController({
	files: {
		wasm: asset("./scram/scramjet.wasm.wasm"),
		all: asset("./scram/scramjet.all.js"),
		sync: asset("./scram/scramjet.sync.js"),
	},
});

scramjet.init();

const connection = new BareMux.BareMuxConnection(
	asset("./baremux/worker.js")
);

form.addEventListener("submit", async (event) => {
	event.preventDefault();

	try {
		await registerSW();

		const url = search(address.value, searchEngine.value);

		await connection.setTransport(asset("./libcurl/index.mjs"), [
			{ websocket: wispUrl },
		]);

		const frame = scramjet.createFrame();
		frame.frame.id = "sj-frame";
		document.body.appendChild(frame.frame);
		frame.go(url);
	} catch (err) {
		error.textContent = "Failed to start Scramjet.";
		errorCode.textContent = err.toString();
		console.error(err);
	}
});
