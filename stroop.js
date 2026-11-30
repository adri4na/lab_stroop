/* initialize jsPsych */
var jsPsych = initJsPsych({
  display_element: 'experiment'
});

/* create timeline */
var timeline = [];

/* define welcome message trial */
var welcome_instructions = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: ` 
    <p>Welcome !</p>
    <p>In this experiment, a coloured word will appear on the screen.</p>
    <p>For each word, you must press the initial of the colour the word is 
    on the keyboard as fast as you can.</p>
    &nbsp;
    <p>E.g: For <span class="red">RED</span>, you must press <kbd>R</kbd> , for red.</p>
    <p>    If the displayed word is <span class="blue">RED</span>, you must press <kbd>B</kbd>, for blue. 
      </p>
      
    &nbsp;
    &nbsp;
    <p> <strong> Ready ? Press any key to begin.</strong></p>
    &nbsp;
    
  `,
};

timeline.push(welcome_instructions);

/* mapping the 4 colours */
var colours = [
  { name: 'red', key: 'r' },
  { name: 'blue', key: 'b' },
  { name: 'green', key: 'g' },
  { name: 'yellow', key: 'y' }
];



/* generate 4 congruent + 4 incongruent stimuli */
// var stimuli = [];
// colours.forEach(function (c, i) {
//   var next = colours[(i + 1) % colours.length];
//   stimuli.push({ word: c.name.toUpperCase(), ink: c.name, key: c.key, condition: 'congruent' });
//   stimuli.push({ word: c.name.toUpperCase(), ink: next.name, key: next.key, condition: 'incongruent' });
// });


/* Separate all 4 congruent pairs and all 12 incongruent pairs */
var congruentPool = [];
var incongruentPool = [];

colours.forEach(function (wordObj) {
  colours.forEach(function (inkObj) {
    var isCongruent = wordObj.name === inkObj.name;
    var item = {
      word: wordObj.name.toUpperCase(),
      ink: inkObj.name,
      key: inkObj.key,
      condition: isCongruent ? 'congruent' : 'incongruent'
    };

    if (isCongruent) {
      congruentPool.push(item);
    } else {
      incongruentPool.push(item);
    }
  });
});

/* 16 congruent (4 x 4) and 16 incongruent (12 + 4) trials = 32 total */
var congruentTrials = [].concat(
  congruentPool,
  congruentPool,
  congruentPool,
  congruentPool
);

var incongruentTrials = incongruentPool.concat(
  jsPsych.randomization.sampleWithoutReplacement(incongruentPool, 4)
);

var stimuli = jsPsych.randomization.shuffle(
  congruentTrials.concat(incongruentTrials)
);

/* randomise order and adds each trial to timeline */
stimuli.forEach(function (item, index) {
  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<span class="stimulus ${item.ink}">${item.word}</span>`,
    choices: ['r', 'b', 'g', 'y'],
    data: {
      stroop_trial: true,
      trial_number: index + 1,
      word: item.word,
      ink_colour: item.ink,
      condition: item.condition,
      correct_key: item.key
    },
    on_finish: function (data) {
      data.key_pressed = data.response;
      data.correct = data.response === data.correct_key;
    }
  });
});


/* function to manage the CSV file */
function downloadCSV() {
  var rows = jsPsych.data.get().filter({ stroop_trial: true }).values();
  var header = 'trial_number,word,ink_colour,condition,key_pressed,correct,rt';
  var lines = rows.map(function (r) {
    return [ /* varaibles to save*/
      r.trial_number,
      r.word,
      r.ink_colour,
      r.condition,
      r.key_pressed,
      r.correct,
      Math.round(r.rt)
    ].join(',');
  });

  var blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'stroop_results.csv';
  link.click();
}

/* final screen with download button */
var end_screen = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <p>Experiment finished! Thank you.</p>
    <button id="download-btn">Download CSV</button>
  `,
  choices: 'NO_KEYS',
  on_load: function () {
    document.getElementById('download-btn').addEventListener('click', downloadCSV);
  }
};
timeline.push(end_screen);

/* start the experiment */
jsPsych.run(timeline);