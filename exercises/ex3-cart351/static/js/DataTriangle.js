//class for our single datapoint object
//you ARE allowed to change it if you wish :)

class myDataTriangle {
  //gets filled from the db request
  constructor(id, day, weather, start_mood, after_mood, am_strength, event_affect_strength, event_name, colorAsString, parentContainer, borderBottom) {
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

    this.colorAsString = colorAsString;
    this.container = document.createElement("div");
    this.container.style.width = '0';
    this.container.style.height = '0';
    this.container.style.borderBottom = `${borderBottom}px solid ${colorAsString}`;
    this.container.style.borderLeft = '25px solid transparent';
    this.container.style.borderRight = '25px solid transparent';
    this.container.style.position = 'absolute';
    // this.container.style.background = this.colorAsString;
    parentContainer.appendChild(this.container);

  }
  update(inX, inY) {
    this.x = inX;
    this.y = inY;
    this.container.style.left = inX + "px";
    this.container.style.top = inY + "px";

  }


}//end class
