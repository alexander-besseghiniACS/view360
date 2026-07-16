const viewer = new View360("#viewer", {
  gyro: true,
  projection: new View360.EquirectProjection({
    src: "./assets/panorama.jpg"
  }),
  plugins: [
    new View360.ControlBar()
  ]
});

viewer.on("ready", () => {
  console.log("READY");
});

viewer.on("error", e => {
  console.error("VIEWER ERROR", e);
});
