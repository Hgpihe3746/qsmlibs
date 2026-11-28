export class WebStandardGPU {
    constructor(cvs, UsagePixelNumberInt = 4) {
        this.cvs = cvs;
        this.ctx = cvs.getContext("2d");
        this.UsagePixelNumber = UsagePixelNumberInt;
        this.imageSize = [Math.round(window.innerWidth / this.UsagePixelNumber), Math.round(window.innerHeight / this.UsagePixelNumber)];
        this.cvs.width = this.imageSize[0];
        this.cvs.height = this.imageSize[1];
        this.cvs.style.width = `${window.innerWidth}px`;
        this.cvs.style.height = `${window.innerHeight}px`;
        this.buffer = this.ctx.createImageData(this.imageSize[0], this.imageSize[1]);
        this.buffer32Array = new Uint32Array(this.buffer.data.buffer);
        this.cvs.style.imageRendering = "pixelated";
        this.FakeArray = new Array(this.imageSize[0] * this.imageSize[1]).fill(0);
    }
    createUint32String([r, g, b, a]) {
        return ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;
    }
    resizeRenderer() {
        this.imageSize = [Math.round(window.innerWidth / this.UsagePixelNumber), Math.round(window.innerHeight / this.UsagePixelNumber)];
        this.cvs.width = this.imageSize[0];
        this.cvs.height = this.imageSize[1];
        this.cvs.style.width = `${window.innerWidth}px`;
        this.cvs.style.height = `${window.innerHeight}px`;
        this.buffer = this.ctx.createImageData(this.imageSize[0], this.imageSize[1]);
        this.buffer32Array = new Uint32Array(this.buffer.data.buffer);
        this.FakeArray = new Array(this.imageSize[0] * this.imageSize[1]).fill(0);
    }
    setBackground([r, g, b, a]) {
        this.buffer32Array.fill(this.createUint32String([r, g, b, a]));
    }
    setPixelPosition([r, g, b, a], x, y) {
        this.buffer32Array[x + y * this.imageSize[0]] = this.createUint32String([r, g, b, a]);
    }
    setShader(Cliend, [r, g, b, a]) {
        this.FakeArray.map((_, i) => {
            let x = i % this.imageSize[0];
            let y = Math.floor(i / this.imageSize[0]);
            if (Cliend(x, y) === true) {
                this.setPixelPosition([r, g, b, a], x, y);
            }
        });
    }
    updateRenderer() {
        this.ctx.putImageData(this.buffer, 0, 0);
    }
}