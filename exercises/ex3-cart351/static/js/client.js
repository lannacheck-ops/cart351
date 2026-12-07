/* PLEASE DO NOT CHANGE THIS FRAMEWORK ....
the get requests are all implemented and working ... 
so there is no need to alter ANY of the existing code: 
rather you just ADD your own ... */

window.onload = function () {
  document.querySelector("#queryChoice").selectedIndex = 0;
  //create once :)
  let description = document.querySelector("#Ex4_title");
  //array to hold the dataPoints
  let dataPoints = [];

  // /**** GeT THE DATA initially :: default view *******/
  // /*** no need to change this one  **/
  runQueryDefault("onload");

  /***** Get the data from drop down selection ****/
  let querySelectDropDown = document.querySelector("#queryChoice");

  querySelectDropDown.onchange = function () {
    console.log(this.value);
    let copyVal = this.value;
    console.log(copyVal);
    runQuery(copyVal);
  };

  /******************* RUN QUERY***************************  */
  async function runQuery(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);

      //reset the children

      document.querySelector("#childOne").innerHTML = "";
      document.querySelector("#childScrollable").innerHTML = "";
      description.textContent = "";
      document.querySelector("#parent-wrapper").style.background =
        "rgba(51,102,255,.2)";

      switch (queryPath) {
        case "default": {
          document.querySelector("#childOne").style.display = 'block';
          document.querySelector("#childScrollable").style.display = 'none'
          displayAsDefault(resJSON);
          break;
        }
        case "one": {
          //sabine done
          document.querySelector("#childOne").style.display = 'block';
          document.querySelector("#childScrollable").style.display = 'none'
          displayInCirclularPattern(resJSON);
          break;
        }
        case "two": {
          //sabine done
          document.querySelector("#childOne").style.display = 'block';
          document.querySelector("#childScrollable").style.display = 'none'
          displayByGroups(resJSON, "weather", "eventName");
          break;
        }
        /***** TO DO FOR EXERCISE 4 *************************
         ** 1: Once you have implemented the mongodb query in server.py,
         ** you will receive it from the get request (THE FETCH HAS ALREADY BEEN IMPLEMENTED:: SEE ABOVE) 
         ** and will automatically will enter into the correct select case
         **  - based on the value that the user chose from the drop down list...)
         ** You need to design and call a custom display function FOR EACH query that you construct ...
         ** 4 queries - I want 4 UNIQUE display functions - you can use the ones I created
         ** as inspiration ONLY - DO NOT just copy and change colors ... experiment, explore, change ...
         ** you can create your own custom objects - but NO images, video or sound... (will get 0).
         ** bonus: if your visualizations(s) are interactive or animate.
         ****/
        case "three": {
          document.querySelector("#childOne").style.display = 'block';
          document.querySelector("#childScrollable").style.display = 'none';
          console.log("three")
          displayPointGraph(resJSON);
          // TODO
          break;
        }
        case "four": {
          console.log("four")
          // TODO
          document.querySelector("#childOne").style.display = 'block';
          document.querySelector("#childScrollable").style.display = 'none';
          displayDayTable(resJSON)
          break;
        }

        case "five": {
          document.querySelector("#childScrollable").style.display = 'block';
          document.querySelector("#childOne").style.display = 'none'
          console.log("five")
          // TODO
          displayTriangleGraph(resJSON);
          break;
        }
        case "six": {
          document.querySelector("#childOne").style.display = 'block';
          document.querySelector("#childScrollable").style.display = 'none';
          console.log("six")
          // TODO
          displayBouncingPoints(resJSON)
          break;
        }
        default: {
          console.log("default case");
          break;
        }
      } //switch
    } catch (err) {
      console.log(err);
    }
  }
  //will make a get request for the data ...

  /******************* RUN DEFAULT QUERY***************************  */
  async function runQueryDefault(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);
      displayAsDefault(resJSON);
    } catch (err) {
      console.log(err);
    }
  }
  /*******************DISPLAY****************************/

  function displayByGroups(resultObj, propOne, propTwo) {
    dataPoints = [];
    let finalHeight = 0;
    //order by WEATHER and Have the event names as the color  ....

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(51, 153, 102,1)";
    description.textContent = "BY WEATHER AND ALSO HAVE EVENT NAMES {COLOR}";
    description.style.color = "rgb(179, 230, 204)";

    let coloredEvents = {};
    let resultSet = resultObj.results;

    //reget
    let possibleEvents = resultObj.events;
    let possibleColors = [
      "rgb(198, 236, 217)",
      "rgb(179, 230, 204)",
      "rgb(159, 223, 190)",
      "rgb(140, 217, 177)",
      "rgb(121, 210, 164)",
      "rgb(102, 204, 151)",
      "rgb(83, 198, 138)",
      "rgb(64, 191, 125)",
      "rgb(255, 204, 179)",
      "rgb(255, 170, 128)",
      "rgb(255, 153, 102)",
      "rgb(255, 136, 77)",
      "rgb(255, 119, 51)",
      "rgb(255, 102, 26)",
      "rgb(255, 85, 0)",
      "rgb(230, 77, 0)",
      "rgb(204, 68, 0)",
    ];

    for (let i = 0; i < possibleColors.length; i++) {
      coloredEvents[possibleEvents[i]] = possibleColors[i];
    }

    let offsetX = 20;
    let offsetY = 150;
    // find the weather of the first one ...
    let currentGroup = resultSet[0][propOne];
    console.log(currentGroup);
    let xPos = offsetX;
    let yPos = offsetY;

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the EVENT ...
          coloredEvents[resultSet[i].event_name],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );

      /** check if we have changed group ***/
      if (resultSet[i][propOne] !== currentGroup) {
        //update
        currentGroup = resultSet[i][propOne];
        offsetX += 150;
        offsetY = 150;
        xPos = offsetX;
        yPos = offsetY;
      }
      // if not just keep on....
      else {
        if (i % 10 === 0 && i !== 0) {
          xPos = offsetX;
          yPos = yPos + 15;
        } else {
          xPos = xPos + 15;
        }
      } //end outer else

      dataPoints[i].update(xPos, yPos);
      finalHeight = yPos;
    } //for

    document.querySelector("#childOne").style.height = `${finalHeight + 20}px`;
  } //function

  /*****************DISPLAY IN CIRCUlAR PATTERN:: <ONE>******************************/
  function displayInCirclularPattern(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    //for circle drawing
    let angle = 0;
    let centerX = window.innerWidth / 2;
    let centerY = 350;

    let scalar = 300;
    let yHeight = Math.cos(angle) * scalar + centerY;

    let resultSet = resultOBj.results;
    let coloredMoods = {};

    let possibleMoods = resultOBj.moods;
    console.log(possibleMoods);
    let possibleColors = [
      "rgba(0, 64, 255,.5)",
      "rgba(26, 83, 255,.5)",
      "rgba(51, 102, 255,.7)",
      "rgba(51, 102, 255,.4)",
      "rgba(77, 121,255,.6)",
      "rgba(102, 140, 255,.6)",
      "rgba(128, 159, 255,.4)",
      "rgba(153, 179, 255,.3)",
      "rgba(179, 198, 255,.6)",
      "rgba(204, 217, 255,.4)",
    ];

    for (let i = 0; i < possibleMoods.length; i++) {
      coloredMoods[possibleMoods[i]] = possibleColors[i];
    }

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(0, 26, 102,1)";
    description.textContent = "BY AFTER MOOD";
    description.style.color = "rgba(0, 64, 255,.5)";

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the day ...
          coloredMoods[resultSet[i].after_mood],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );
      /*** circle drawing ***/
      xPos = Math.sin(angle) * scalar + centerX;
      yPos = Math.cos(angle) * scalar + centerY;
      angle += 0.13;

      if (angle > 2 * Math.PI) {
        angle = 0;
        scalar -= 20;
      }
      dataPoints[i].update(xPos, yPos);
    } //for

    document.querySelector("#childOne").style.height = `${yHeight}px`;
  } //function

  /*****************DISPLAY AS DEFAULT GRID :: AT ONLOAD ******************************/
  function displayAsDefault(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    const NUM_COLS = 50;
    const CELL_SIZE = 20;
    let coloredDays = {};
    let resultSet = resultOBj.results;
    possibleDays = resultOBj.days;
    /*
  1: get the array of days (the second entry in the resultOBj)
  2: for each possible day (7)  - create a key value pair -> day: color and put in the
  coloredDays object
  */
    console.log(possibleDays);
    let possibleColors = [
      "rgb(255, 102, 153)",
      "rgb(255, 77, 136)",
      "rgb(255, 51, 119)",
      "rgb(255, 26, 102)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
    ];

    for (let i = 0; i < possibleDays.length; i++) {
      coloredDays[possibleDays[i]] = possibleColors[i];
    }
    /* for through each result
    1: create a new MyDataPoint object and pass the properties from the db result entry to the object constructor
    2: set the color using the coloredDays object associated with the resultSet[i].day
    3:  put into the dataPoints array.
    **/
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(255,0,0,.4)";
    description.textContent = "DEfAULT CASE";
    description.style.color = "rgb(255, 0, 85)";

    //last  element is the helper array...
    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].evnet_name,
          //map to the day ...
          coloredDays[resultSet[i].day],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point"
        )
      );

      /** this code is rather brittle - but does the job for now .. draw a grid of data points ..
//*** drawing a grid ****/
      if (i % NUM_COLS === 0) {
        //reset x and inc y (go to next row)
        xPos = 0;
        yPos += CELL_SIZE;
      } else {
        //just move along in the column
        xPos += CELL_SIZE;
      }
      //update the position of the data point...
      dataPoints[i].update(xPos, yPos);
    } //for
    document.querySelector("#childOne").style.height = `${yPos + CELL_SIZE}px`;
  }
  /*****************DISPLAY AS HORIZONAL POINT GRAPH PART 3******************************/
  function displayPointGraph(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;

    let resultSet = resultOBj.results;
    let coloredMoods = {};
    let afterMoodData = {};

    let possibleMoods = resultOBj.positive_moods;
    console.log(possibleMoods);
    let possibleColors = [
      "rgb(241, 255, 43)",
      "rgb(88, 128, 247)",
      "rgb(92, 255, 51)",
      "rgb(255, 51, 201)",
      "rgb(245, 147, 28)"
    ];

    for (let i = 0; i < possibleMoods.length; i++) {
      coloredMoods[possibleMoods[i]] = possibleColors[i];
      // For every possible mood create a key with an array
      afterMoodData[possibleMoods[i]] = []
    }
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgb(85, 85, 6)";
    description.textContent = "BY POSITIVE AFTER MOOD";
    description.style.color = "rgb(179, 230, 204)";
    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the after mood key ...
          coloredMoods[resultSet[i].after_mood],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_three"
        )
      );
      yPos = 20 * possibleMoods.indexOf(resultSet[i].after_mood) + 30;
      afterMoodData[resultSet[i].after_mood].push(resultSet[i].dataId);
      // Object.keys(afterMoodData).forEach((key, index) => {
      //   console.log(index, key, user[key]);
      // });
      if (afterMoodData[resultSet[i].after_mood].includes(resultSet[i].dataId)) {
        const moodX = afterMoodData[resultSet[i].after_mood].indexOf(resultSet[i].dataId)

        xPos = moodX * 10;
      }

      dataPoints[i].update(xPos, yPos);
      document.querySelector("#childOne").style.height = `${yPos + 100}px`;
    }
  }
  /*****************DISPLAY AS HORIZONTAL BAR GRAPH WITH POINTS PART 4 ******************************/
  function displayDayTable(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;

    let resultSet = resultOBj.results;
    let weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    let possibleEvents = ['walking in a forest', 'swimming in the ocean', 'dining with sibling', 'taking a nap with a cat',
      'watching rain fall though the window',
      'reading a comic', 'baking a chocolate cake', 'rollerskating', 'reading a comic',
      'planting roses', 'chomping on carrots', 'whistling in the wind',
      'walking through a dark tunnel', 'sunbathing in the desert', 'visitng a parent for an afternoon',
      'learning a new programming language', 'running up stairs'];
    let eventColor = {}
    let dailyData = {}
    let possibleColors = [
      "#eca945",
      "#A82743",
      "#E15E32",
      "#C0D23E",
      "#E5F04C",
      "#92F04C",
      "#4CF0DA",
      "#4C9FF0",
      "#A64CF0",
      "#F04C7D",
      "#F0B14C",
      "#AAF04C",
      "#DDF04C",
      "#F05D4C",
      "#F04CE8",
      "#A1DBB2",
      "#53777A",
      "#424254"

    ];
    // Create a key for each week day
    weekDays.forEach((value) => {
      dailyData[value] = [];
    });

    possibleEvents.forEach((value, index) => {
      eventColor[value] = possibleColors[index];
    });
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgb(0, 0, 0)";
    description.textContent = "BY WEEKDAY AND EVENTNAME";
    description.style.color = "rgb(37, 5, 49)";
    for (let i = 0; i < resultSet.length - 1; i++) {
      console.log(resultSet[i].day);
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the after mood key ...
          eventColor[resultSet[i].event_name],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_four"
        )
      );
      yPos = 55 * weekDays.indexOf(resultSet[i].day) + 30;
      dailyData[resultSet[i].day].push(resultSet[i].dataId);
      // Object.keys(afterMoodData).forEach((key, index) => {
      //   console.log(index, key, user[key]);
      // });
      if (dailyData[resultSet[i].day].includes(resultSet[i].dataId)) {
        const moodX = dailyData[resultSet[i].day].indexOf(resultSet[i].dataId)

        xPos = moodX * 4;
      }

      dataPoints[i].update(xPos, yPos);

    }
    document.querySelector("#childOne").style.height = `${yPos + 100}px`;
  }
  /*****************DISPLAY AS TRIANGLE GRAPH PART 5******************************/
  function displayTriangleGraph(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    // console.log(resultOBj);

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgb(25, 156, 200)";
    document.querySelector("#childScrollable").style.height = `${300}px`;
    description.textContent = "BY AFFECT STRENGTH";
    description.style.color = "rgb(179, 230, 204)";
    let width = 25;
    let colour;
    let resultSet = resultOBj.results
    let mondayArray = [];
    let tuesdayArray = [];
    let height;
    for (let i = 0; i < resultSet.length - 1; i++) {

      let r = 255;
      let g = 255;

      // Map the event affect strength to a number between 0-1
      let affectStrengthMultiplier = 0;

      if (resultSet[i].event_affect_strength >= 5) {
        affectStrengthMultiplier = Math.abs(1 - (resultSet[i].event_affect_strength / 10))
        g = Math.round(255 * (affectStrengthMultiplier));
        r = 255;
      }
      else {
        affectStrengthMultiplier = resultSet[i].event_affect_strength / 4;
        g = 255;
        r = Math.round(255 * (affectStrengthMultiplier))
      }

      colour = `rgb(${r}, ${g}, 0)`;
      affectStrengthMultiplier = resultSet[i].event_affect_strength / 10;
      height = 50 + (affectStrengthMultiplier * 60);

      console.log(resultSet[i].event_affect_strength);

      dataPoints.push(
        new myDataTriangle(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          colour,
          //last parameter is where should this go...
          document.querySelector("#childScrollable"),
          //Border Botttom Height for the traingle shape
          height
        )
      );

      // // Set the ypos of the triangle to match the triangle's height
      // yPos = height;
      if (resultSet[i].day == 'Monday') {
        mondayArray.push(resultSet[i]);
        if (height > 50) {
          yPos = 50 - (height - 50);
        }
        else {
          yPos = 50
        }

        xPos = width * mondayArray.indexOf(resultSet[i]) + 5;
      }
      else {
        tuesdayArray.push(resultSet[i]);
        if (height > 50) {
          yPos = (50 * 4) - (height - 50);
        }
        else {
          yPos = 50 * 4;
        }
        console.log(height);
        xPos = width * tuesdayArray.indexOf(resultSet[i]) + 5;
      }


      dataPoints[i].update(xPos, yPos);
    }
  }
  /*****************DISPLAY AS POINTS THAT BOUNCE AROUND THE CONTAINER  PART 6******************************/
  function displayBouncingPoints(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    let resultSet = resultOBj.results;
    let coloredWeather = {};

    let possibleMoods = resultOBj.negative_moods;
    let possibleWeathers = resultOBj.weather;
    console.log(possibleMoods);
    let possibleColors = [
      "rgb(98, 104, 118)",
      "rgb(0, 118, 202)",
      "rgb(251, 255, 0)",
      "rgb(77, 105, 116)",
      "rgb(104, 223, 45)",
      "rgb(225, 238, 247)",
      "rgb(156, 156, 156)",
      "rgb(239, 19, 122)"
    ];
    let possibleSpeed = {
      angry: 8,
      sad: 3,
      calm: 5,
      neutral: 4,
      anxious: 10,
      moody: 7,
      hurt: 2
    }

    for (let i = 0; i < possibleWeathers.length; i++) {
      coloredWeather[possibleWeathers[i]] = possibleColors[i];
    }


    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgb(9, 174, 138)";
    description.textContent = "BY NEGATIVE MOOD";
    description.style.color = "rgb(3, 10, 64)";
    for (let i = 0; i < resultSet.length - 1; i++) {

      dataPoints.push(
        new myDataPointAnimated(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the after mood key ...
          coloredWeather[resultSet[i].weather],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point",
          resultSet[i].after_mood_strength
        )
      );
      console.log(possibleSpeed[resultSet[i].start_mood]);
      yPos = Math.floor(Math.random() * ((document.querySelector("#childOne").getBoundingClientRect().bottom - 200) - 5 + 1)) + 5;
      xPos = Math.floor(Math.random() * ((document.querySelector("#childOne").getBoundingClientRect().right - 200) - 5 + 1)) + 5;

      dataPoints[i].update(xPos, yPos);
    }
    document.querySelector("#childOne").style.height = `${yPos + 100}px`;
    window.requestAnimationFrame(animate);
    function animate() {
      for (let i = 0; i < dataPoints.length; i++) {
        dataPoints[i].movePoints();
        dataPoints[i].checkBounds(document.querySelector("#childOne").getBoundingClientRect());
      }
      window.requestAnimationFrame(animate);
    }
  }

  /***********************************************/
};
