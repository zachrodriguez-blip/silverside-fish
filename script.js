let fish = [];
let logoImage;
let targets = [];
let state = 'FREE'; // 'FREE' or 'LOGO'
const MAX_FISH = 4500;
let particleSize = 2;

// Flow Field Variables
let zOff = 0;
let flowScale = 0.002;

function preload() {
  logoImage = loadImage('data:image/png;base64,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');
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  logoImage.loadPixels();

  let scaleFactor = min(width * 0.8 / logoImage.width, height * 0.6 / logoImage.height);
  let scaledW = logoImage.width * scaleFactor;
  let scaledH = logoImage.height * scaleFactor;
  let offsetX = (width - scaledW) / 2;
  let offsetY = (height - scaledH) / 2;

  let step = 1;
  let validPoints = [];

  while (true) {
    validPoints = [];
    for (let y = 0; y < logoImage.height; y += step) {
      for (let x = 0; x < logoImage.width; x += step) {
        let index = (x + y * logoImage.width) * 4;
        let a = logoImage.pixels[index + 3];
        if (a > 128) {
          validPoints.push(createVector(x * scaleFactor + offsetX, y * scaleFactor + offsetY));
        }
      }
    }

    if (validPoints.length <= MAX_FISH || step >= 10) {
      break;
    }
    step++;
  }

  particleSize = (step * scaleFactor) * 1.2;

  shuffle(validPoints, true);

  for (let i = 0; i < validPoints.length; i++) {
    fish.push(new Fish(random(width), random(height), validPoints[i]));
  }

  targets = validPoints;
}

function draw() {
  background(0, 30, 45);

  zOff += 0.002; // Very slow evolution for smooth, predictable patterns

  for (let f of fish) {
    f.behaviors();
    f.update();
    f.show();
  }
}

function mouseClicked() {
  if (state === 'FREE') {
    state = 'LOGO';
  } else {
    state = 'FREE';
    for (let f of fish) {
      f.locked = false;
      let explosion = p5.Vector.random2D();
      explosion.mult(random(10, 20));
      f.applyForce(explosion);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

class Fish {
  constructor(x, y, target) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D();
    this.acc = createVector();
    this.target = target;

    this.maxSpeed = 3.0; // Slower for smoother motion
    this.maxForce = 0.08; // Much lower for gradual steering
    this.r = 4;
    this.locked = false;
    this.angle = random(TWO_PI);

    this.morph = 0;
  }

  behaviors() {
    if (state === 'FREE') {
      if (this.morph > 0) this.morph -= 0.05;
      if (this.morph < 0) this.morph = 0;

      // --- Flow Field Following (PRIMARY FORCE) ---
      let xOff = this.pos.x * flowScale;
      let yOff = this.pos.y * flowScale;
      let theta = noise(xOff, yOff, zOff) * TWO_PI * 6;
      let flow = p5.Vector.fromAngle(theta);
      flow.setMag(this.maxSpeed);

      let flowSteer = p5.Vector.sub(flow, this.vel);
      flowSteer.limit(this.maxForce * 2.0); // Gentle steering
      this.applyForce(flowSteer);

      // --- Mouse Interaction ---
      let mouseDist = p5.Vector.dist(this.pos, createVector(mouseX, mouseY));
      if (mouseDist < 150) {
        let repel = this.seek(createVector(mouseX, mouseY));
        repel.mult(-6); // Reduced for smoother repulsion
        this.applyForce(repel);
      }

      // --- Separation ONLY (gentle force) ---
      let separate = this.separate(fish);
      separate.mult(4.5); // Increased for more spacing
      this.applyForce(separate);

      this.edges();

    } else if (state === 'LOGO') {
      if (this.morph < 1) this.morph += 0.05;
      if (this.morph > 1) this.morph = 1;

      if (!this.locked) {
        let arrive = this.arrive(this.target);
        arrive.mult(3);
        this.applyForce(arrive);

        let d = p5.Vector.dist(this.pos, this.target);
        if (d < 2) {
          this.locked = true;
          this.pos.x = this.target.x;
          this.pos.y = this.target.y;
          this.vel.mult(0);
          this.acc.mult(0);
          this.angle = 0;
        }
      }
    }
  }

  applyForce(force) {
    this.acc.add(force);
  }

  update() {
    if (!this.locked) {
      this.pos.add(this.vel);
      this.vel.add(this.acc);
      this.vel.limit(this.maxSpeed);

      // Velocity damping for smoother motion
      this.vel.mult(0.98);

      this.acc.mult(0);

      // Very smooth rotation
      if (this.vel.mag() > 0.1 && state === 'FREE') {
        this.angle = lerp(this.angle, this.vel.heading(), 0.03); // Very slow rotation
      }
    }
  }

  show() {
    push();
    translate(this.pos.x, this.pos.y);

    noStroke();

    if (this.morph < 0.5) {
      rotate(this.angle);

      fill(220, 230, 255, 230);
      beginShape();
      curveVertex(this.r * 2.5, 0);
      curveVertex(this.r * 2.5, 0);
      curveVertex(this.r * 0.5, -this.r * 0.8);
      curveVertex(-this.r * 1.5, -this.r * 0.4);
      curveVertex(-this.r * 1.5, this.r * 0.4);
      curveVertex(this.r * 0.5, this.r * 0.8);
      curveVertex(this.r * 2.5, 0);
      curveVertex(this.r * 2.5, 0);
      endShape();

      fill(200, 210, 240, 200);
      beginShape();
      vertex(-this.r * 1.2, 0);
      vertex(-this.r * 2.5, -this.r * 1.0);
      vertex(-this.r * 1.8, 0);
      vertex(-this.r * 2.5, this.r * 1.0);
      endShape(CLOSE);

      fill(240, 240, 255, 180);
      ellipse(this.r * 0.5, 0, this.r * 1.2, this.r * 0.6);

      fill(255, 255, 255, 150);
      rect(-this.r, -this.r * 0.1, this.r * 2, this.r * 0.2);

    } else {
      fill(240, 245, 255, 255);
      rectMode(CENTER);
      rect(0, 0, particleSize, particleSize);
    }

    pop();
  }

  seek(target) {
    let desired = p5.Vector.sub(target, this.pos);
    desired.setMag(this.maxSpeed);
    let steer = p5.Vector.sub(desired, this.vel);
    steer.limit(this.maxForce);
    return steer;
  }

  arrive(target) {
    let desired = p5.Vector.sub(target, this.pos);
    let d = desired.mag();
    let speed = this.maxSpeed;
    if (d < 100) {
      speed = map(d, 0, 100, 0, this.maxSpeed);
    }
    desired.setMag(speed);
    let steer = p5.Vector.sub(desired, this.vel);
    steer.limit(this.maxForce);
    return steer;
  }

  // Helper for Toroidal Distance
  getToroidalVector(v1, v2) {
    let dx = v2.x - v1.x;
    let dy = v2.y - v1.y;

    if (dx > width / 2) dx -= width;
    else if (dx < -width / 2) dx += width;

    if (dy > height / 2) dy -= height;
    else if (dy < -height / 2) dy += height;

    return createVector(dx, dy);
  }

  separate(boids) {
    let desiredseparation = 70.0; // Increased for a bit more spacing
    let steer = createVector(0, 0, 0);
    let count = 0;
    for (let i = 0; i < 50; i++) {
      let other = random(boids);
      if (other === this) continue;

      // Toroidal distance check
      let diff = this.getToroidalVector(other.pos, this.pos);
      let d = diff.mag();

      if ((d > 0) && (d < desiredseparation)) {
        diff.normalize();
        diff.div(d);
        steer.add(diff);
        count++;
      }
    }
    if (count > 0) {
      steer.div(count);
    }
    if (steer.mag() > 0) {
      steer.setMag(this.maxSpeed);
      steer.sub(this.vel);
      steer.limit(this.maxForce);
    }
    return steer;
  }

  edges() {
    if (this.pos.x > width) this.pos.x = 0;
    if (this.pos.x < 0) this.pos.x = width;
    if (this.pos.y > height) this.pos.y = 0;
    if (this.pos.y < 0) this.pos.y = height;
  }
}
