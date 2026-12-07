//class for our single datapoint object
//you ARE allowed to change it if you wish :)

class myDataPointAnimated {
  //gets filled from the db request
  constructor(id, day, weather, start_mood, after_mood, am_strength, event_affect_strength, event_name, colorAsString, parentContainer, cssStyle, emotionIntensity) {
    this.id = id;
    this.day = day;
    this.weather = weather;
    this.start_mood = start_mood;
    this.after_mood = after_mood;
    this.am_strength = parseInt(am_strength);
    this.event_affect_strength = parseInt(event_affect_strength);
    this.event_name = event_name;
    this.x = 0;
    this.y = 0;
    this.width = emotionIntensity;
    this.height = emotionIntensity;
    this.dir = [1, -1];
    this.speed = {
      x: emotionIntensity * this.dir[Math.floor(Math.random() * this.dir.length)],
      y: emotionIntensity * this.dir[Math.floor(Math.random() * this.dir.length)]
    }


    this.colorAsString = colorAsString;
    this.container = document.createElement("div");
    this.container.classList.add(cssStyle);
    this.container.style.background = this.colorAsString;
    this.container.style.width = emotionIntensity + 'px';
    this.container.style.height = emotionIntensity + 'px';
    this.container.style.borderRadius = emotionIntensity + 'px';
    this.parent = parentContainer
    parentContainer.appendChild(this.container);

  }
  update(inX, inY) {
    this.x = inX;
    this.y = inY;
    this.container.style.left = inX + "px";
    this.container.style.top = inY + "px";

  }
  movePoints() {
    this.container.style.left = parseInt(this.container.style.left) + this.speed.x + "px";
    this.container.style.top = parseInt(this.container.style.top) + this.speed.y + "px";
  }
  checkBounds(bounds) {

    if (parseInt(this.container.style.left) > (bounds.right - bounds.x - this.container.style.width)) {
      this.speed.x *= -1;

    } else if (parseInt(this.container.style.left) < bounds.left - bounds.x) {
      this.speed.x *= -1;
    }

    if (parseInt(this.container.style.top) > bounds.bottom - bounds.y - this.container.style.height) {
      this.speed.y *= -1;

    } else if (parseInt(this.container.style.top) < bounds.top - bounds.y) {
      this.speed.y *= -1;
    }
  }

}//end class
